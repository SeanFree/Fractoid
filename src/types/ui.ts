export type UiColor =
  | 'primary'
  | 'secondary'
  | 'neutral'
  | 'error'
  | 'success'
  | 'warning'
  | 'info'

export interface UiSelectOption<T = string> {
  label: string
  value: T
}
