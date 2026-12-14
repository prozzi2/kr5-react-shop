import { Link } from 'react-router-dom'
import { price } from '../components/ProductCard'
import useProducts from '../useProducts'

export function CartItems({ cart, remove, children }) {
  const { data, status } = useProducts()
  if (!Object.keys(cart).length) return children
  if (status) return status
  const items = data.filter(item => cart[item.id])
  const total = items.reduce((sum, item) => sum + item.price * cart[item.id], 0)
  return (
    <>
      {items.map(({ id, title, price: cost }) => (
        <div className="row item" key={id}>
          <Link to={'/catalog/' + id}>{title}</Link>
          <span>{cart[id]} × {price(cost)}</span>
          {remove && <button onClick={() => remove(id)}>Удалить</button>}
        </div>
      ))}
      <h2>Итого {price(total)}</h2>
      {children}
    </>
  )
}

export default function CartPage({ cart, remove }) {
  return (
    <>
      <h1>Корзина</h1>
      {Object.keys(cart).length ? (
        <CartItems cart={cart} remove={remove}>
          <Link className="button" to="/order">Оформить заявку →</Link>
        </CartItems>
      ) : <p>Корзина пуста. <Link to="/catalog">В каталог</Link></p>}
    </>
  )
}
