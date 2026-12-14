import { Link } from 'react-router-dom'
import { ProductList } from '../components/ProductCard'
import useProducts from '../useProducts'

export default function HomePage({ add }) {
  const { data, status } = useProducts()
  return (
    <>
      <section className="hero">
        <div>
          <h1>Сила в твоих<br />руках</h1>
          <p>Магазин рук для армрестлинга и повседневных дел.</p>
          <Link className="button" to="/catalog">Смотреть каталог →</Link>
        </div>
        <img src="/images/pravaya_ruka.webp" alt="" />
      </section>
      <h2>Выбор Боба</h2>
      {status || <ProductList products={data.filter(item => [1, 3, 5].includes(item.id))} add={add} />}
    </>
  )
}
