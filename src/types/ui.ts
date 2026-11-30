export type UiColor =
  | 'primary'
  | 'secondary'
  | 'neutral'
  | 'error'
  | 'success'
  | 'warning'
  | 'info'

export interface UiSelectOption<T> {
  label: string
  value: T
}
