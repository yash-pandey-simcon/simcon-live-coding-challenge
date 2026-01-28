export function processFormData<T extends object>(data: T) {
  const shouldSimulateSlow =
    import.meta.env.MODE !== 'production' &&
    import.meta.env.VITE_SIMULATE_SLOW !== 'false'

  if (shouldSimulateSlow && Object.keys(data).length > 0) {
    const start = performance.now()
    while (performance.now() - start < 300) {
      // Simulate expensive client-side processing
    }
  }

  return data
}
