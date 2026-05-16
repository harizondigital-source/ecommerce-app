import {
  useEffect,
  useState,
} from 'react'

import { useParams } from 'react-router-dom'

import MainLayout from '../layouts/MainLayout'

import ProductCard from '../components/ProductCard'

import {
  getSingleProduct,
  getAllProducts,
} from '../services/productService'

import type { Product } from '../types/product'

import { useAppDispatch } from '../hooks/reduxHooks'

import { addToCart } from '../redux/slices/cartSlice'

const ProductDetails = () => {
  const { id } = useParams()

  const [product, setProduct] =
    useState<Product | null>(null)

  const [relatedProducts, setRelatedProducts] =
    useState<Product[]>([])

  const [loading, setLoading] =
    useState(true)

  const [message, setMessage] =
    useState('')

  const dispatch = useAppDispatch()

  useEffect(() => {
    const fetchProduct =
      async () => {
        try {
          const data =
            await getSingleProduct(id!)

          setProduct(data)

          const allProducts =
            await getAllProducts()

          const filteredProducts =
            allProducts.filter(
              (
                item: Product
              ) =>
                item.category ===
                  data.category &&
                item.id !== data.id
            )

          setRelatedProducts(
            filteredProducts.slice(
              0,
              4
            )
          )
        } catch (error) {
          console.log(error)
        } finally {
          setLoading(false)
        }
      }

    fetchProduct()
  }, [id])

  if (loading) {
    return (
      <h1 className="text-center mt-10 text-3xl">
        Loading...
      </h1>
    )
  }

  if (!product) {
    return (
      <h1>Product not found</h1>
    )
  }

  return (
    <MainLayout>
      <div className="grid md:grid-cols-2 gap-10">
        <img
          src={product.image}
          alt={product.title}
          className="h-96 object-contain w-full"
        />

        <div>
          <h1 className="text-3xl font-bold">
            {product.title}
          </h1>

          <p className="text-gray-600 mt-4">
            {product.description}
          </p>

          <p className="text-3xl text-green-600 font-bold mt-6">
            ${product.price}
          </p>

          <button
            onClick={() => {
              dispatch(
                addToCart(product)
              )

              setMessage(
                'Product added to cart'
              )

              setTimeout(() => {
                setMessage('')
              }, 2000)
            }}
            className="bg-black text-white px-6 py-3 rounded-lg mt-6"
          >
            Add To Cart
          </button>

          {message && (
            <p className="text-green-600 mt-3 font-medium">
              {message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-3xl font-bold mb-8">
          Related Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProducts.map(
            (product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            )
          )}
        </div>
      </div>
    </MainLayout>
  )
}

export default ProductDetails

