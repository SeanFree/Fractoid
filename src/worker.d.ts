interface WorkerMessage<
  T extends string,
  D extends Record<string | number, unknown> = never,
> {
  payload?: D
  type: T
}
