import { Link } from 'react-router'
import Icon from '../ui/Icon'
import { Photo } from '../ui/UI'
import { usePriceRequest } from '../forms/priceContext'
import { categoryBySlug } from '../../data/catalogue'

/**
 * One product, shop-style: the photo on a soft backdrop, its category, name,
 * spec and a price request. Shared by the Home shop rail and the catalogue.
 */
export default function ProductTile({ product, index = 0, sizes = '(max-width: 900px) 50vw, (max-width: 1100px) 33vw, 300px' }) {
  const requestPrice = usePriceRequest()
  const cat = categoryBySlug(product.category)
  const ask = () => requestPrice({ product: product.name, division: cat.division })
  return (
    <li className="product" style={{ '--i': Math.min(index, 8) }}>
      <div className="product__media">
        {/* The photo opens the same price request; the text button below is the one in the tab order. */}
        <button type="button" className="product__img" tabIndex={-1} aria-hidden="true" onClick={ask}>
          <Photo name={product.image} ratio="1 / 1" sizes={sizes} />
        </button>
        <Link to={`/products/${cat.slug}`} className="product__tag">{cat.name}</Link>
      </div>
      <div className="product__body">
        <h3 className="product__title">{product.name}</h3>
        <p className="product__spec">{product.spec}</p>
        <button type="button" className="product__cta" onClick={ask} aria-label={`Request a price for ${product.name}`}>
          Request a price <Icon name="arrow" size={15} />
        </button>
      </div>
    </li>
  )
}
