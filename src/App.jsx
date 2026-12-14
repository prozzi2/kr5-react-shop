import { Link, NavLink, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import OrderPage from './pages/OrderPage'
import useSavedState from './useSavedState'

function Header({ count }) {
  return (
    <header>
      <Link className="logo" to="/"><img src="/images/favicon.png" alt="" />Shop_ot_bob</Link>
      <nav>
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/catalog">Каталог</NavLink>
        <NavLink to="/order">Заявка</NavLink>
      </nav>
      <NavLink className="basket" to="/cart">Корзина <span aria-live="polite">{count}</span></NavLink>
    </header>
  )
}

function NotFoundPage() {
  return <><h1>404 — Страница не найдена</h1><Link to="/">На главную</Link></>
}

export default function App() {
  const [cart, setCart] = useSavedState('bob-cart', {})
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)

  function add(id) {
    setCart({ ...cart, [id]: (cart[id] || 0) + 1 })
  }

  function remove(id) {
    const next = { ...cart }
    delete next[id]
    setCart(next)
  }

  return (
    <>
      <Header count={count} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage add={add} />} />
          <Route path="/catalog" element={<CatalogPage add={add} />} />
          <Route path="/catalog/:productId" element={<ProductPage add={add} />} />
          <Route path="/cart" element={<CartPage cart={cart} remove={remove} />} />
          <Route path="/order" element={<OrderPage cart={cart} clear={() => setCart({})} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}
