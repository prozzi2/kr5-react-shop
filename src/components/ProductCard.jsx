import { Link } from 'react-router-dom'

export function price(value) {
  return value.toLocaleString('ru-RU') + ' ₽'
}

export default function ProductCard({ product, add, details = false }) {
  const { id, title, image, category, rating, description, isAvailable } = product
  const url = '/catalog/' + id
  return (
    <article className={details ? 'details' : 'card'}>
      <Link to={url} tabIndex={-1}><img src={image} alt={title} /></Link>
      <div>
        <small>{category} <b>★ {rating}</b></small>
        {details ? <h1>{title}</h1> : <h3><Link to={url}>{title}</Link></h3>}
        {details && <p>{description}</p>}
        {details && <dl>
          {Object.entries(product.specs).map(([label, value]) => (
            <div className="row" key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>}
        {details && isAvailable && <p>В наличии</p>}
        <div className="row">
          <strong>{price(product.price)}</strong>
          <button disabled={!isAvailable} onClick={() => add(id)}>
            {isAvailable ? 'В корзину' : 'Нет в наличии'}
          </button>
        </div>
      </div>
    </article>
  )
}

export function ProductList({ products, add }) {
  if (!products.length) return <p>Товары не найдены</p>
  return (
    <div className="grid">
      {products.map(item => <ProductCard key={item.id} product={item} add={add} />)}
    </div>
  )
}
