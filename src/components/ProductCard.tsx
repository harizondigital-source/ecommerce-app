import { Link } from 'react-router-dom'
import type { Product } from '../types/product'

interface Props {
  product: Product
}

const ProductCard = ({ product }: Props) => {
  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-52 w-full object-contain"
      />

      <h2 className="font-bold mt-4 line-clamp-1">
        {product.title}
      </h2>

      <p className="text-green-600 font-semibold mt-2">
        ${product.price}
      </p>

      <Link
        to={`/product/${product.id}`}
        className="mt-4 inline-block bg-black text-white px-4 py-2 rounded-lg"
      >
        View Details
      </Link>
      <div className="flex gap-2 mt-3">

</div>
    </div>
  )
}

export default ProductCard