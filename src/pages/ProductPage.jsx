import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import useProducts from '../useProducts'

export default function ProductPage({ add }) {
  const { productId } = useParams()
  const { data, status } = useProducts(productId)
  if (status) return status
  return (
    <>
      <Link to="/catalog">← В каталог</Link>
      {data ? <ProductCard product={data} add={add} details /> : <h1>Товар не найден</h1>}
    </>
  )
}
