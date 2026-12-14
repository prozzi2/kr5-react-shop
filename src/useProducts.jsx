import { useEffect, useState } from 'react'
import { getProducts, getProductById } from './api/productsApi'

export default function useProducts(productId) {
  const [data, setData] = useState()
  const [error, setError] = useState(false)

  useEffect(() => {
    if (error) return
    const controller = new AbortController()
    const { signal } = controller
    setData(undefined)
    const request = productId ? getProductById(productId, signal) : getProducts(signal)
    request.then(setData).catch(() => {
      if (!signal.aborted) setError(true)
    })
    return () => controller.abort()
  }, [productId, error])

  if (error) return { status: (
    <section role="alert">
      <p>Не удалось загрузить товары.</p>
      <button onClick={() => setError(false)}>Повторить</button>
    </section>
  ) }
  if (data === undefined) return { status: <p role="status">Загрузка товаров…</p> }
  return { data }
}
