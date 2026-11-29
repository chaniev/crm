import { expect, test, type Locator } from '@playwright/test'
import { contrastRatio, parseColor } from '../../src/theme/contrast'

export async function expectReadableText(text: Locator, name: string) {
  await expect(text).toBeVisible()
  await text.evaluate(element => element.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' }))
  await text.evaluate(() => document.fonts.ready.then(() => undefined))
  await test.info().attach(name, { body: await text.screenshot(), contentType: 'image/png' })

  const { color, opacity } = await text.evaluate(element => {
    let opacity = 1
    for (let node: Element | null = element; node; node = node.parentElement) {
      opacity *= Number(getComputedStyle(node).opacity)
    }
    return { color: getComputedStyle(element).color, opacity }
  })
  const foreground = parseColor(color)
  foreground.a *= opacity

  // Capture what is actually painted behind the glyphs, including translucent surfaces.
  await text.evaluate(element => element.setAttribute('data-contrast-sample', ''))
  const background = await text.screenshot({
    style: '[data-contrast-sample], [data-contrast-sample] * { color: transparent !important; }',
  })
  await text.evaluate(element => element.removeAttribute('data-contrast-sample'))
  // A radio label also paints a border and an indicator outside its glyphs.
  const textBounds = await text.evaluate(element => {
    const box = element.getBoundingClientRect()
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
    const rectangles = []
    while (walker.nextNode()) {
      const node = walker.currentNode
      if (!node.textContent?.trim()) continue
      const range = document.createRange()
      range.selectNodeContents(node)
      for (const rect of range.getClientRects()) {
        rectangles.push({
          x: (rect.left - box.left) / box.width, y: (rect.top - box.top) / box.height,
          width: rect.width / box.width, height: rect.height / box.height,
        })
      }
    }
    return rectangles
  })
  const backgroundColors = await text.page().evaluate(async ({ encoded, textBounds }) => {
    const image = new Image()
    image.src = 'data:image/png;base64,' + encoded
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = image.width
    canvas.height = image.height
    const context = canvas.getContext('2d')!
    context.drawImage(image, 0, 0)
    const colors = new Set<string>()
    for (const rect of textBounds) {
      const x = Math.max(0, Math.ceil(rect.x * image.width))
      const y = Math.max(0, Math.ceil(rect.y * image.height))
      const right = Math.min(image.width, Math.floor((rect.x + rect.width) * image.width))
      const bottom = Math.min(image.height, Math.floor((rect.y + rect.height) * image.height))
      if (right <= x || bottom <= y) continue
      const pixels = context.getImageData(x, y, right - x, bottom - y).data
      for (let i = 0; i < pixels.length; i += 4) {
        colors.add('rgb(' + pixels[i] + ',' + pixels[i + 1] + ',' + pixels[i + 2] + ')')
      }
    }
    return Array.from(colors)
  }, { encoded: background.toString('base64'), textBounds })
  expect(backgroundColors.length).toBeGreaterThan(0)

  const measurements = backgroundColors.map(bg => ({ bg, ratio: contrastRatio(foreground, bg) }))
  const worst = measurements.reduce((left, right) => left.ratio < right.ratio ? left : right)
  const measurement = { color, opacity, background: worst.bg, ratio: worst.ratio }
  await test.info().attach(name + '-contrast', { body: JSON.stringify(measurement), contentType: 'application/json' })
  expect.soft(worst.ratio, name + ' ' + JSON.stringify(measurement)).toBeGreaterThanOrEqual(4.5)
}
