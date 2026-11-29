import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MantineProvider, NativeSelect, Paper, Title } from '@mantine/core'
import { Button } from '../../../frontend/src/features/shared/Button'
import { createGymCrmTheme } from '../../../frontend/src/theme/createGymCrmTheme'
import { defaultGreenProfile } from '../../../frontend/src/theme/profiles'
import { createSemanticVariables } from '../../../frontend/src/theme/semanticVariables'
import '@mantine/core/styles.css'
import '@fontsource/onest/400.css'
import '@fontsource/onest/700.css'
import './prototype.css'

const names = ['Алексеева Анна Александровна', 'Власов Игорь Павлович', 'Денисова Ольга Ивановна', 'Захарова Полина Константиновна', 'Орлов Александр Евгеньевич', 'Петров Максим Александрович', 'Петров Максим Дмитриевич', 'Смирнов Роман Александрович']
const options = ['Не отмечено', 'Был', 'Не был']
const sales = [
  { id: 'b', amount: '4 000 ₽', paid: '21 октября', bought: '22 октября', period: '23 октября — 21 ноября' },
  { id: 'a', amount: '6 000 ₽', paid: '25 октября', bought: '26 октября', period: '27 октября — 25 ноября' },
]
const modes = [
  { value: 'normal', label: 'Обычная работа' },
  { value: 'failure', label: 'Ошибка первого сохранения' },
  { value: 'conflict', label: 'Два подходящих абонемента у второго Петрова' },
  { value: 'restricted', label: 'Продажа недоступна / занятие только для чтения' },
]
const crmVariables = createSemanticVariables(defaultGreenProfile)
for (const [name, value] of Object.entries(crmVariables)) document.documentElement.style.setProperty(name, value)

function saleFromAddress() {
  const match = /^#sale-([0-3])([ab])$/.exec(location.hash)
  return match ? { client: Number(match[1]), sale: match[2] } : null
}

function Sales({ restricted }: { restricted: boolean }) {
  const [opened, setOpened] = useState<string | null>(() => saleFromAddress()?.sale ?? null)
  const [client, setClient] = useState(() => saleFromAddress()?.client ?? 3)
  const origin = useRef<{ id: string; scroll: number } | null>(null)
  const sale = sales.find(item => item.id === opened)
  useEffect(() => {
    const sync = () => {
      const target = saleFromAddress()
      setOpened(target?.sale ?? null)
      if (target) setClient(target.client)
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const returnToQueue = () => {
    if (origin.current && saleFromAddress()) history.back()
    else { history.replaceState(null, '', location.pathname); setOpened(null) }
  }
  const showingDetail = Boolean(opened)
  useLayoutEffect(() => {
    if (showingDetail) {
      window.scrollTo(0, 0)
      document.getElementById('detail-title')?.focus({ preventScroll: true })
    } else if (origin.current) {
      window.scrollTo(0, origin.current.scroll)
      document.getElementById(origin.current.id)?.focus({ preventScroll: true })
    }
  }, [showingDetail])

  if (sale) return <>
    <Button variant="ghost" onClick={returnToQueue}>← К списку внимания</Button>
    <Title order={2} id="detail-title" tabIndex={-1}>{names[client]}</Title>
    <h3>Абонементы</h3>
    {restricted ? <Paper withBorder p="md" role="alert">Выбранная продажа недоступна.</Paper> : <>
      <NativeSelect label="Продажа" value={opened!} data={sales.map(item => ({ value: item.id, label: 'Месячный · ' + item.bought }))} onChange={e => {
        const next = e.currentTarget.value
        history.replaceState(null, '', '#sale-' + client + next)
        setOpened(next)
      }} />
      <Paper withBorder p="md" mt="sm"><b>Месячный</b><p className="amount">Оплата {sale.amount} · {sale.paid}</p>
        <p>Период действия {sale.period}</p><small>Оформлен {sale.bought}</small></Paper>
      <details className="history"><summary>История абонементов</summary>
        {sales.map(item => <Paper key={item.id} withBorder p="md" mt="sm"><b>Месячный · оформлен {item.bought}</b><p>Комментарий к продаже · группа ММА</p>
          <dl className="version">{[['Оплата', item.amount + ' · ' + item.paid], ['Период действия', item.period], ['Запись внесла', 'Ольга Климова']].map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
          <table><caption>Версия продажи</caption><thead><tr><th>Оплата</th><th>Период действия</th><th>Запись внесла</th></tr></thead>
            <tbody><tr><td>{item.amount} · {item.paid}</td><td>{item.period}</td><td>Ольга Климова</td></tr></tbody></table>
        </Paper>)}
      </details>
    </>}
  </>
  return <><Title order={2}>Внимание</Title><section className="queue" aria-label="Клиенты">
    {names.slice(0, 4).map((name, index) => <Paper key={name} withBorder p="md"><b>{name}</b>
      {sales.slice(0, index === 3 ? 2 : 1).map(item => <div className="reason" key={item.id}>
        <a id={'reason-' + index + item.id} href={'#sale-' + index + item.id} onClick={e => {
          origin.current = { id: e.currentTarget.id, scroll: window.scrollY }
        }}>Месячный</a><span>Истёк {item.period.split(' — ')[1]}</span>
      </div>)}<a href="tel:+70000000000">+7 000 000-00-00</a>
    </Paper>)}</section></>
}

function Attendance({ mode }: { mode: string }) {
  const [page, setPage] = useState<'list' | 'lesson' | 'profile'>('list')
  const [all, setAll] = useState(false)
  const [marks, setMarks] = useState(names.map(() => options[0]))
  const [profile, setProfile] = useState(0)
  const [pending, setPending] = useState<Record<number, string>>({})
  const [failure, setFailure] = useState<{ id: number; value: string; conflict: boolean } | null>(null)
  const [receipt, setReceipt] = useState<{ id: number; value: string } | null>(null)
  const failOnce = useRef(mode === 'failure')
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>())
  const nextFocus = useRef<string | null>(null)
  const restricted = mode === 'restricted'
  const visible = names.map((_, id) => id).filter(id => all || marks[id] === options[0])
  useEffect(() => {
    const active = timers.current
    return () => active.forEach(timer => clearTimeout(timer))
  }, [])
  useLayoutEffect(() => {
    if (!nextFocus.current) return
    const target = document.getElementById(nextFocus.current)
    if (target) { target.focus(); nextFocus.current = null }
  })
  function save(id: number, value: string) {
    if (timers.current.has(id) || restricted) return
    setFailure(null)
    setReceipt(null)
    setPending(previous => ({ ...previous, [id]: value }))
    const timer = setTimeout(() => {
      timers.current.delete(id)
      setPending(previous => {
        const next = { ...previous }
        delete next[id]
        return next
      })
      const conflict = mode === 'conflict' && id === 6 && value === 'Был'
      if (failOnce.current || conflict) {
        failOnce.current = false
        setFailure({ id, value, conflict })
        return
      }
      if (!all && value !== options[0] && document.getElementById('row-' + id)?.contains(document.activeElement)) {
        const remaining = visible.filter(other => other !== id)
        const next = remaining.find(other => other > id) ?? remaining.at(-1)
        nextFocus.current = next === undefined ? 'edit-last' : 'mark-' + next + '-0'
      }
      setMarks(previous => previous.map((old, index) => index === id ? value : old))
      setReceipt({ id, value })
    }, 400)
    timers.current.set(id, timer)
  }
  function warning(id: number) {
    if (id !== 4 && id !== 6) return null
    if (restricted) return 'Есть предупреждение по абонементу.'
    if (mode === 'conflict' && id === 6) {
      return 'Найдено несколько подходящих абонементов. Обновите карточку клиента или обратитесь к администратору.'
    }
    return id === 6
      ? 'Есть предупреждение по абонементу. Посещение можно отметить.'
      : 'Срок абонемента истёк. Посещение можно отметить.'
  }
  if (page === 'list') return <><Title order={2}>Занятия сегодня</Title><Paper withBorder p="md">
    <b>10:30–12:00 · ММА воскресенье</b><p className="secondary">Тренер · Александр Сергеевич Иванов</p>
    <Button onClick={() => setPage('lesson')}>Открыть занятие</Button></Paper></>
  if (page === 'profile') return <><Title order={2}>{names[profile]}</Title><p>Группа ММА · Центр</p>
    <Button onClick={() => { nextFocus.current = 'name-' + profile; setPage('lesson') }}>Вернуться к занятию</Button></>
  return <><Button variant="ghost" onClick={() => setPage('list')}>← К занятиям</Button><Title order={2}>ММА воскресенье</Title>
    <p className="secondary">29 ноября · 10:30–12:00 · зал 1</p>
    <div className="filters">{['Не отмечено', 'Все'].map((label, i) => <Button key={label} aria-pressed={all === Boolean(i)} variant={all === Boolean(i) ? 'primary' : 'secondary'} onClick={() => setAll(Boolean(i))}>{label}</Button>)}</div>
    {restricted && <p>Занятие доступно только для просмотра.</p>}
    <div role="status" className={receipt ? 'receipt' : ''}>{receipt && <><strong>{names[receipt.id]} — {receipt.value.toLowerCase()}</strong>
      <Button id="edit-last" variant="secondary" onClick={() => { const target = 'mark-' + receipt.id + '-' + options.indexOf(marks[receipt.id])
        if (all) document.getElementById(target)?.focus()
        else { nextFocus.current = target; setAll(true) } }}>Изменить</Button></>}</div>
    {visible.length === 0 && <p>Все клиенты отмечены.</p>}
    <section className="roster" aria-label="Состав занятия">{visible.map(id => <Paper className="row" id={'row-' + id} key={id} withBorder>
      <div><div className="identity"><span className="avatar" aria-hidden="true">{names[id].split(' ').slice(0, 2).map(part => part[0]).join('')}</span><button className="name" id={'name-' + id} disabled={Boolean(pending[id])} onClick={() => { setProfile(id); setPage('profile') }}>{names[id]}</button></div>
        {(id === 4 || id === 6) && <p className="warning">{warning(id)}</p>}</div>
      <div><div role="radiogroup" aria-labelledby={'name-' + id} className="choices">{options.map((label, i) =>
        <label key={label}><input id={'mark-' + id + '-' + i} type="radio" name={'client-' + id} checked={(pending[id] ?? marks[id]) === label} disabled={restricted} aria-disabled={Boolean(pending[id])} onChange={() => save(id, label)} />{label}</label>)}</div>
        {Boolean(pending[id]) && <small role="status">Сохраняем…</small>}
        {failure?.id === id && <div className="error" role="alert">{failure.conflict ? 'Не удалось сохранить отметку из-за конфликта абонементов.' : 'Не удалось сохранить.'} <Button variant="secondary" onClick={() => {
          document.getElementById('mark-' + id + '-' + options.indexOf(marks[id]))?.focus()
          save(id, failure.value)
        }}>Повторить</Button></div>}
      </div></Paper>)}</section>
  </>
}

function Preview() {
  const [role, setRole] = useState(saleFromAddress() ? 'admin' : 'coach')
  function switchRole(next: string) {
    if (role === next) return
    history.replaceState(null, '', location.pathname)
    setRole(next)
  }
  const [mode, setMode] = useState('normal')
  return <MantineProvider theme={createGymCrmTheme(defaultGreenProfile)}>
    <header><b>K-4PRO</b><span>Филиал Центр</span></header><main>
      <nav aria-label="Сценарии прототипа"><Button variant={role === 'coach' ? 'primary' : 'secondary'} onClick={() => switchRole('coach')}>Тренер</Button>
        <Button variant={role === 'admin' ? 'primary' : 'secondary'} onClick={() => switchRole('admin')}>Администратор</Button></nav>
      {role === 'coach' ? <Attendance key={mode} mode={mode} /> : <Sales key={mode} restricted={mode === 'restricted'} />}
      <footer><NativeSelect label="Данные прототипа" data={modes} value={mode} onChange={e => setMode(e.currentTarget.value)} /></footer>
    </main></MantineProvider>
}
createRoot(document.getElementById('root')!).render(<Preview />)
