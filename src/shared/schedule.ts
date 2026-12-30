/**
 * Cron and visual schedule helpers shared by the Host scheduler, workflow
 * validation, DSL mapping and the Client preview. Pure JavaScript/Intl only;
 * no Node APIs so the Client bundle can import it.
 */

export const STUDIO_SCHEDULE_MODES = ['visual', 'cron'] as const
export type StudioScheduleMode = (typeof STUDIO_SCHEDULE_MODES)[number]

export const STUDIO_SCHEDULE_FREQUENCIES = ['hourly', 'daily', 'weekly', 'monthly'] as const
export type StudioScheduleFrequency = (typeof STUDIO_SCHEDULE_FREQUENCIES)[number]

export const STUDIO_SCHEDULE_WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const
export type StudioScheduleWeekday = (typeof STUDIO_SCHEDULE_WEEKDAYS)[number]

export type StudioScheduleMonthlyDay = number | 'last'

export interface StudioScheduleVisualConfig {
  /** Dify visual time: 12-hour clock, e.g. "12:00 AM" or "2:30 PM". */
  time: string
  weekdays: StudioScheduleWeekday[]
  onMinute: number
  monthlyDays: StudioScheduleMonthlyDay[]
}

export interface StudioScheduleSpec {
  mode: StudioScheduleMode
  frequency: StudioScheduleFrequency
  cronExpression: string
  visualConfig: StudioScheduleVisualConfig
  timezone: string
}

export type StudioScheduleLastStatus = 'idle' | 'running' | 'success' | 'error' | 'paused'

export interface StudioSchedulePlan {
  appId: string
  appName: string
  nodeId: string
  title: string
  enabled: boolean
  cronExpression: string
  timezone: string
  nextRunAt: string | null
  lastRunAt: string | null
  lastStatus: StudioScheduleLastStatus
  lastError?: string
  lastRunId?: string
  updatedAt: string
}

export class ScheduleConfigError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ScheduleConfigError'
  }
}

export const STUDIO_SCHEDULE_DEFAULT_TIME = '12:00 AM'
export const STUDIO_SCHEDULE_DEFAULT_TIMEZONE = 'UTC'

export function defaultScheduleVisualConfig(): StudioScheduleVisualConfig {
  return {
    time: STUDIO_SCHEDULE_DEFAULT_TIME,
    weekdays: ['sun'],
    onMinute: 0,
    monthlyDays: [1],
  }
}

export function defaultScheduleSpec(): StudioScheduleSpec {
  return {
    mode: 'visual',
    frequency: 'daily',
    cronExpression: '',
    visualConfig: defaultScheduleVisualConfig(),
    timezone: STUDIO_SCHEDULE_DEFAULT_TIMEZONE,
  }
}

const TIME_RE = /^(?:0?\d|1[0-2]):([0-5]\d) (AM|PM)$/

/** Validate and canonicalize the 12-hour Dify time (e.g. "02:30 PM" -> "2:30 PM"). */
export function canonicalScheduleTime(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const match = value.trim().match(TIME_RE)
  if (!match) return null
  const hour = Number.parseInt(value.trim().split(':')[0] ?? '', 10)
  if (hour < 1 || hour > 12) return null
  return `${hour}:${match[1]} ${match[2]}`
}

export function isValidTimezone(value: unknown): value is string {
  if (typeof value !== 'string' || value.trim() === '') return false
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: value.trim() })
    return true
  } catch {
    return false
  }
}

function visualTimeParts(time: string): { hour: number; minute: number } {
  const canonical = canonicalScheduleTime(time)
  if (!canonical) throw new ScheduleConfigError(`时间格式不合法：${time || '（空）'}（需为 12 小时制，如 12:00 AM 或 2:30 PM）`)
  const [hourRaw, minuteRaw, period] = canonical.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/)!.slice(1)
  let hour = Number.parseInt(hourRaw, 10)
  if (period === 'AM' && hour === 12) hour = 0
  if (period === 'PM' && hour !== 12) hour += 12
  return { hour, minute: Number.parseInt(minuteRaw, 10) }
}

function weekdayNumber(day: StudioScheduleWeekday): number {
  return STUDIO_SCHEDULE_WEEKDAYS.indexOf(day)
}

/** Dify visual mode -> standard 5-field cron expression. */
export function compileVisualSchedule(frequency: StudioScheduleFrequency, config: StudioScheduleVisualConfig): string {
  if (!(STUDIO_SCHEDULE_FREQUENCIES as readonly string[]).includes(frequency)) {
    throw new ScheduleConfigError(`不支持的调度频率：${String(frequency)}`)
  }
  if (frequency === 'hourly') {
    const minute = config.onMinute
    if (!Number.isInteger(minute) || minute < 0 || minute > 59) {
      throw new ScheduleConfigError('每小时调度的分钟数必须为 0–59 的整数')
    }
    return `${minute} * * * *`
  }
  const { hour, minute } = visualTimeParts(config.time)
  if (frequency === 'daily') return `${minute} ${hour} * * *`
  if (frequency === 'weekly') {
    const days = [...new Set(config.weekdays.map(weekdayNumber))].filter((day) => day >= 0).sort((a, b) => a - b)
    if (days.length === 0) throw new ScheduleConfigError('每周调度至少需要选择一个星期')
    return `${minute} ${hour} * * ${days.join(',')}`
  }
  const days: number[] = []
  let last = false
  for (const day of config.monthlyDays) {
    if (day === 'last') {
      last = true
      continue
    }
    if (!Number.isInteger(day) || day < 1 || day > 31) {
      throw new ScheduleConfigError('每月调度的日期必须为 1–31 或 last')
    }
    if (!days.includes(day)) days.push(day)
  }
  days.sort((a, b) => a - b)
  if (days.length === 0 && !last) throw new ScheduleConfigError('每月调度至少需要选择一个日期')
  const dayText = [...days.map(String), ...(last ? ['L'] : [])].join(',')
  return `${minute} ${hour} ${dayText} * *`
}

const CRON_MACROS: Readonly<Record<string, string>> = {
  '@yearly': '0 0 1 1 *',
  '@annually': '0 0 1 1 *',
  '@monthly': '0 0 1 * *',
  '@weekly': '0 0 * * 0',
  '@daily': '0 0 * * *',
  '@midnight': '0 0 * * *',
  '@hourly': '0 * * * *',
}

function expandCronMacro(expression: string): string {
  const trimmed = expression.trim().toLowerCase()
  if (trimmed.startsWith('@')) {
    const expanded = CRON_MACROS[trimmed]
    if (!expanded) throw new ScheduleConfigError(`不支持的 Cron 宏：${expression}`)
    return expanded
  }
  return expression.trim()
}

export function effectiveScheduleCron(spec: StudioScheduleSpec): string {
  const cron = spec.mode === 'cron'
    ? expandCronMacro(spec.cronExpression)
    : compileVisualSchedule(spec.frequency, spec.visualConfig)
  parseCron(cron)
  return cron
}

interface ParsedCron {
  minute: Set<number>
  hour: Set<number>
  day: Set<number>
  dayLast: boolean
  dayAny: boolean
  month: Set<number>
  weekday: Set<number>
  weekdayAny: boolean
}

const MONTH_NAMES: Readonly<Record<string, number>> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
}

const WEEKDAY_NAMES: Readonly<Record<string, number>> = {
  sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6,
}

function parseCronValue(
  token: string,
  min: number,
  max: number,
  names?: Readonly<Record<string, number>>,
  normalize?: (value: number) => number,
): number {
  const lower = token.trim().toLowerCase()
  let value: number
  if (names && Object.prototype.hasOwnProperty.call(names, lower)) {
    value = names[lower] as number
  } else {
    if (!/^\d+$/.test(lower)) throw new ScheduleConfigError(`Cron 值不合法：${token || '（空）'}`)
    value = Number.parseInt(lower, 10)
  }
  if (normalize) value = normalize(value)
  if (!Number.isFinite(value) || value < min || value > max) {
    throw new ScheduleConfigError(`Cron 值超出范围：${token}`)
  }
  return value
}

function parseCronField(
  field: string,
  min: number,
  max: number,
  names?: Readonly<Record<string, number>>,
  normalize?: (value: number) => number,
  allowLast = false,
): { values: Set<number>; any: boolean; last: boolean } {
  const trimmed = field.trim()
  if (trimmed === '') throw new ScheduleConfigError('Cron 字段不能为空')
  const values = new Set<number>()
  let any = false
  let last = false
  for (const part of trimmed.split(',')) {
    const item = part.trim()
    if (item === '') throw new ScheduleConfigError('Cron 列表包含空项')
    if (item.toLowerCase() === 'l') {
      if (!allowLast) throw new ScheduleConfigError('L 只能用于每月的日期字段')
      last = true
      continue
    }
    const [rangeRaw, stepRaw, extra] = item.split('/')
    if (extra !== undefined) throw new ScheduleConfigError(`Cron 项不合法：${item}`)
    let step = 1
    if (stepRaw !== undefined) {
      if (!/^\d+$/.test(stepRaw) || Number.parseInt(stepRaw, 10) < 1) {
        throw new ScheduleConfigError(`Cron 步长不合法：${item}`)
      }
      step = Number.parseInt(stepRaw, 10)
    }
    const range = rangeRaw.trim()
    if (range === '*') {
      if (stepRaw === undefined) any = true
      for (let value = min; value <= max; value += step) values.add(normalize ? normalize(value) : value)
      continue
    }
    if (range.includes('-')) {
      const [startRaw, endRaw, extraRange] = range.split('-')
      if (extraRange !== undefined) throw new ScheduleConfigError(`Cron 范围不合法：${item}`)
      const start = parseCronValue(startRaw, min, max, names)
      const end = parseCronValue(endRaw, min, max, names)
      if (start > end) throw new ScheduleConfigError(`Cron 范围起点大于终点：${item}`)
      for (let value = start; value <= end; value += step) values.add(normalize ? normalize(value) : value)
      continue
    }
    const start = parseCronValue(range, min, max, names)
    if (stepRaw !== undefined) {
      for (let value = start; value <= max; value += step) values.add(normalize ? normalize(value) : value)
    } else {
      values.add(normalize ? normalize(start) : start)
    }
  }
  return { values, any, last }
}

function normalizeWeekday(value: number): number {
  return value === 7 ? 0 : value
}

function parseCron(expression: string): ParsedCron {
  const fields = expression.trim().split(/\s+/)
  if (fields.length !== 5) {
    throw new ScheduleConfigError('Cron 表达式必须为 5 个字段（分 时 日 月 周）')
  }
  const minute = parseCronField(fields[0], 0, 59)
  const hour = parseCronField(fields[1], 0, 23)
  const day = parseCronField(fields[2], 1, 31, undefined, undefined, true)
  const month = parseCronField(fields[3], 1, 12, MONTH_NAMES)
  const weekday = parseCronField(fields[4], 0, 7, WEEKDAY_NAMES, normalizeWeekday)
  return {
    minute: minute.values,
    hour: hour.values,
    day: day.values,
    dayLast: day.last,
    dayAny: day.any,
    month: month.values,
    weekday: weekday.values,
    weekdayAny: weekday.any,
  }
}

interface LocalParts {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
}

const formatterCache = new Map<string, Intl.DateTimeFormat>()

function formatterFor(timeZone: string): Intl.DateTimeFormat {
  const cached = formatterCache.get(timeZone)
  if (cached) return cached
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    calendar: 'gregory',
    numberingSystem: 'latn',
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  formatterCache.set(timeZone, formatter)
  return formatter
}

function localParts(epochMs: number, timeZone: string): LocalParts {
  const parts = formatterFor(timeZone).formatToParts(new Date(epochMs))
  const value = (type: Intl.DateTimeFormatPartTypes): number => {
    const found = parts.find((part) => part.type === type)
    return found ? Number.parseInt(found.value, 10) : 0
  }
  const hour = value('hour')
  return {
    year: value('year'),
    month: value('month'),
    day: value('day'),
    hour: hour === 24 ? 0 : hour,
    minute: value('minute'),
    second: value('second'),
  }
}

function localAsUtc(parts: LocalParts): number {
  return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second)
}

function zonedTimeToUtc(year: number, month: number, day: number, hour: number, minute: number, timeZone: string): number | null {
  const target = localAsUtc({ year, month, day, hour, minute, second: 0 })
  let guess = target
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const localized = localParts(guess, timeZone)
    const offset = localAsUtc(localized) - guess
    const next = target - offset
    if (next === guess) break
    guess = next
  }
  const check = localParts(guess, timeZone)
  if (
    check.year !== year
    || check.month !== month
    || check.day !== day
    || check.hour !== hour
    || check.minute !== minute
  ) {
    return null
  }
  return guess
}

function dateMatches(parsed: ParsedCron, year: number, month: number, day: number): boolean {
  if (!parsed.month.has(month)) return false
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay()
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate()
  const dayMatch = parsed.day.has(day) || (parsed.dayLast && day === lastDay)
  const weekdayMatch = parsed.weekday.has(weekday)
  if (parsed.dayAny && parsed.weekdayAny) return true
  if (parsed.dayAny) return weekdayMatch
  if (parsed.weekdayAny) return dayMatch
  return dayMatch || weekdayMatch
}

function addCivilDays(year: number, month: number, day: number, amount: number): { year: number; month: number; day: number } {
  const date = new Date(Date.UTC(year, month - 1, day + amount))
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() }
}

const MAX_SEARCH_DAYS = 366 * 8 + 2

/** Next `count` UTC instants for an already-expanded 5-field cron expression. */
export function nextCronOccurrences(
  cronExpression: string,
  timezone: string,
  fromMs: number,
  count = 1,
): string[] {
  if (!isValidTimezone(timezone)) throw new ScheduleConfigError(`时区不合法：${timezone || '（空）'}`)
  const zone = timezone.trim()
  const parsed = parseCron(expandCronMacro(cronExpression))
  const hours = [...parsed.hour].sort((a, b) => a - b)
  const minutes = [...parsed.minute].sort((a, b) => a - b)
  const fromLocal = localParts(fromMs, zone)
  const base = { year: fromLocal.year, month: fromLocal.month, day: fromLocal.day }
  const results: string[] = []
  for (let offset = 0; offset <= MAX_SEARCH_DAYS && results.length < count; offset += 1) {
    const current = addCivilDays(base.year, base.month, base.day, offset)
    if (dateMatches(parsed, current.year, current.month, current.day)) {
      const candidates: number[] = []
      for (const hour of hours) {
        for (const minute of minutes) {
          if (offset === 0) {
            const key = hour * 60 + minute
            const fromKey = fromLocal.hour * 60 + fromLocal.minute
            if (key < fromKey) continue
          }
          const utc = zonedTimeToUtc(current.year, current.month, current.day, hour, minute, zone)
          if (utc !== null && utc > fromMs) candidates.push(utc)
        }
      }
      candidates.sort((a, b) => a - b)
      for (const candidate of candidates) {
        if (results.length >= count) break
        const iso = new Date(candidate).toISOString()
        if (!results.includes(iso)) results.push(iso)
      }
    }
  }
  return results
}

export function nextCronOccurrence(cronExpression: string, timezone: string, fromMs: number): string | null {
  return nextCronOccurrences(cronExpression, timezone, fromMs, 1)[0] ?? null
}

export function scheduleSpecFingerprint(cronExpression: string, timezone: string): string {
  return `${effectiveCronValue(cronExpression)}|${timezone.trim()}`
}

function effectiveCronValue(cronExpression: string): string {
  return expandCronMacro(cronExpression)
}

export function nextScheduleOccurrences(spec: StudioScheduleSpec, fromMs: number, count = 1): string[] {
  return nextCronOccurrences(effectiveScheduleCron(spec), spec.timezone, fromMs, count)
}

export function nextScheduleOccurrence(spec: StudioScheduleSpec, fromMs: number): string | null {
  return nextScheduleOccurrences(spec, fromMs, 1)[0] ?? null
}

/** Validate a complete schedule spec and return the effective 5-field cron. */
export function validateScheduleSpec(spec: StudioScheduleSpec): string {
  if (!(STUDIO_SCHEDULE_MODES as readonly string[]).includes(spec.mode)) {
    throw new ScheduleConfigError(`不支持的调度模式：${String(spec.mode)}`)
  }
  if (!isValidTimezone(spec.timezone)) throw new ScheduleConfigError(`时区不合法：${spec.timezone || '（空）'}`)
  const cron = effectiveScheduleCron(spec)
  if (nextCronOccurrence(cron, spec.timezone, Date.now()) === null) {
    throw new ScheduleConfigError('该计划在未来八年内没有可执行时间')
  }
  return cron
}
