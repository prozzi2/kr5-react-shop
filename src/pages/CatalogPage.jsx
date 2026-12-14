import { useState } from 'react'
import { ProductList } from '../components/ProductCard'
import useProducts from '../useProducts'

function CatalogControls({ categories, filters, onChange }) {
  return (
    <div className="controls">
      <input type="search" name="search" placeholder="Поиск по названию"
        aria-label="Поиск по названию" value={filters.search} onChange={onChange} />
      <select aria-label="Категория" name="category" value={filters.category} onChange={onChange}>
        <option value="">Все категории</option>
        {categories.map(name => <option key={name}>{name}</option>)}
      </select>
      <select aria-label="Сортировка" name="sort" value={filters.sort} onChange={onChange}>
        <option value="">По умолчанию</option>
        <option value="asc">Сначала дешевле</option>
        <option value="desc">Сначала дороже</option>
      </select>
    </div>
  )
}

export default function CatalogPage({ add }) {
  const { data: products, status } = useProducts()
  const [filters, setFilters] = useState({ search: '', category: '', sort: '' })
  if (status) return status

  const categories = [...new Set(products.map(product => product.category))]
  const { search, category, sort } = filters
  const query = search.trim().toLowerCase()
  const items = products.filter(product =>
    product.title.toLowerCase().includes(query) && (!category || product.category === category)
  )
  if (sort === 'asc') items.sort((a, b) => a.price - b.price)
  if (sort === 'desc') items.sort((a, b) => b.price - a.price)

  function change({ target }) {
    setFilters({ ...filters, [target.name]: target.value })
  }

  return (
    <>
      <h1>Каталог</h1>
      <CatalogControls categories={categories} filters={filters} onChange={change} />
      <ProductList products={items} add={add} />
    </>
  )
}
