/** 模拟网络延迟 */
export function fakeDelay(ms: number = 300 + Math.random() * 500): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/** 模拟 API 调用 */
export async function mockApi<T>(data: T, delay?: number): Promise<T> {
  await fakeDelay(delay)
  return data
}

/** 生成短 ID */
let counter = Date.now()
export function uid(prefix: string = 'id'): string {
  return `${prefix}-${(counter++).toString(36)}`
}
