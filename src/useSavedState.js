import { useEffect, useState } from 'react'

export default function useSavedState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      if (Object.values(value).some(Boolean)) localStorage.setItem(key, JSON.stringify(value))
      else localStorage.removeItem(key)
    } catch {
      console.warn('Сохранение в браузере недоступно')
    }
  }, [key, value])

  return [value, setValue]
}
