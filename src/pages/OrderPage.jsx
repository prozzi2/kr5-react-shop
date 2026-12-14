import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CartItems } from './CartPage'
import useSavedState from '../useSavedState'

const emptyForm = { name: '', email: '', phone: '', comment: '' }

function validate({ name, email, phone, comment }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Введите имя от двух символов'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Проверьте e-mail'
  if (!/^(\+7|7|8)\d{10}$/.test(phone.replace(/[\s()-]/g, ''))) errors.phone = 'Введите номер с +7 или 8 и ещё 10 цифр'
  if (comment.trim() && comment.trim().length < 10) errors.comment = 'Введите хотя бы 10 символов'
  return errors
}

function FormField({ label, error, ...props }) {
  const Field = props.name === 'comment' ? 'textarea' : 'input'
  return (
    <label>
      {label}
      <Field {...props} aria-invalid={!!error} />
      {error && <small role="alert">{error}</small>}
    </label>
  )
}

export default function OrderPage({ cart, clear }) {
  const [form, setForm] = useSavedState('bob-draft', emptyForm)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  function change({ target }) {
    setForm({ ...form, [target.name]: target.value })
    setErrors({ ...errors, [target.name]: '' })
  }

  function submit(event) {
    event.preventDefault()
    const issues = validate(form)
    setErrors(issues)
    if (Object.keys(issues).length) return
    setForm(emptyForm)
    clear()
    setDone(true)
  }

  if (done) return (
    <section role="status">
      <h1>Заявка подготовлена</h1>
      <p>Это учебный магазин. Данные не отправлены.</p>
      <Link to="/catalog">Вернуться в каталог</Link>
    </section>
  )

  return (
    <>
      <h1>Заявка</h1>
      {Object.keys(cart).length > 0 && <CartItems cart={cart} />}
      <form noValidate onSubmit={submit}>
        <p>Черновик сохраняется в этом браузере. Используй тестовые данные.</p>
        <FormField label="Имя" name="name" value={form.name} error={errors.name} onChange={change} />
        <FormField label="E-mail" name="email" type="email" value={form.email} error={errors.email} onChange={change} />
        <FormField label="Телефон" name="phone" type="tel" value={form.phone} error={errors.phone} onChange={change} />
        <FormField label="Комментарий (необязательно)" name="comment" value={form.comment} error={errors.comment} onChange={change} />
        <button>Подготовить заявку</button>
      </form>
    </>
  )
}
