import { ProductList, price } from '../components/ProductCard'
import useProducts from '../useProducts'

export const initialFilters = {
  search: '', category: '', gender: '', maxPrice: 60000, stock: false, sort: ''
}

function CatalogControls({ categories, filters, setFilters }) {
  function change({ target }) {
    let value = target.value
    if (target.type === 'checkbox') value = target.checked
    if (target.type === 'range') value = target.valueAsNumber
    setFilters({ ...filters, [target.name]: value })
  }

  return (
    <div className="controls">
      <input type="search" name="search" placeholder="Поиск по названию"
        aria-label="Поиск по названию" value={filters.search} onChange={change} />
      <select aria-label="Категория" name="category" value={filters.category} onChange={change}>
        <option value="">Все категории</option>
        {categories.map(name => <option key={name}>{name}</option>)}
      </select>
      <select aria-label="Для кого" name="gender" value={filters.gender} onChange={change}>
        <option value="">Для всех</option>
        <option value="m">Мужские</option>
        <option value="f">Женские</option>
      </select>
      <select aria-label="Сортировка" name="sort" value={filters.sort} onChange={change}>
        <option value="">По умолчанию</option>
        <option value="asc">Сначала дешевле</option>
        <option value="desc">Сначала дороже</option>
        <option value="title">По названию А–Я</option>
        <option value="rating">По рейтингу</option>
      </select>
      <label className="limit">
        Цена до {price(filters.maxPrice)}
        <input type="range" name="maxPrice" min="5000" max={initialFilters.maxPrice} step="50"
          value={filters.maxPrice} onChange={change} />
      </label>
      <label className="stock">
        <input type="checkbox" name="stock" checked={filters.stock} onChange={change} />
        Только в наличии
      </label>
      <button onClick={() => setFilters(initialFilters)}>Сбросить фильтры</button>
    </div>
  )
}

export default function CatalogPage({ add, filters, setFilters }) {
  const { data: products, status } = useProducts()
  if (status) return status

  const categories = [...new Set(products.map(product => product.category))]
  const { search, category, gender, maxPrice, stock, sort } = filters
  const query = search.trim().toLowerCase()
  const items = products.filter(product =>
    product.title.toLowerCase().includes(query) &&
    (!category || product.category === category) &&
    (!gender || product.gender === gender) &&
    product.price <= maxPrice &&
    (!stock || product.isAvailable)
  )
  if (sort === 'asc') items.sort((a, b) => a.price - b.price)
  if (sort === 'desc') items.sort((a, b) => b.price - a.price)
  if (sort === 'title') items.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
  if (sort === 'rating') items.sort((a, b) => b.rating - a.rating)

  return (
    <>
      <h1>Каталог <small aria-live="polite">Найдено {items.length} из {products.length}</small></h1>
      <CatalogControls categories={categories} filters={filters} setFilters={setFilters} />
      <ProductList products={items} add={add} />
    </>
  )
}
