import {
  useEffect,
  useMemo,
  useState,
  useCallback,
} from 'react'

import MainLayout from '../layouts/MainLayout'

import ProductCard from '../components/ProductCard'

import { getAllProducts } from '../services/productService'

import type { Product } from '../types/product'

const Home = () => {
  const [products, setProducts] =
    useState<Product[]>([])

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState('')

  const [searchTerm, setSearchTerm] =
    useState('')

  const [selectedCategory, setSelectedCategory] =
    useState('all')

  const fetchProducts = useCallback(
    async () => {
      try {
        const data =
          await getAllProducts()

        setProducts(data)
      } catch (error) {
        console.log(error)

        setError(
          'Failed to load products'
        )
      } finally {
        setLoading(false)
      }
    },
    []
  )

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        products.map(
          (product) =>
            product.category
        )
      ),
    ]

    return [
      'all',
      ...uniqueCategories,
    ]
  }, [products])

  const filteredProducts =
    useMemo(() => {
      return products.filter(
        (product) => {
          const matchesSearch =
            product.title
              .toLowerCase()
              .includes(
                searchTerm.toLowerCase()
              )

          const matchesCategory =
            selectedCategory ===
              'all' ||
            product.category ===
              selectedCategory

          return (
            matchesSearch &&
            matchesCategory
          )
        }
      )
    }, [
      products,
      searchTerm,
      selectedCategory,
    ])

  if (loading) {
    return (
      <MainLayout>
        <h1 className="text-center text-3xl mt-10">
          Loading...
        </h1>
      </MainLayout>
    )
  }

  if (error) {
    return (
      <MainLayout>
        <p className="text-red-500 text-center mt-10">
          {error}
        </p>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="flex justify-end items-center gap-2 mb-6">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
          className="border border-gray-300 px-3 py-1.5 rounded-md text-sm w-40 focus:outline-none"
        />

        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(
              e.target.value
            )
          }
          className="border border-gray-300 px-2 py-1.5 rounded-md text-sm focus:outline-none bg-white"
        >
          {categories.map(
            (category) => (
              <option
                key={category}
                value={category}
              >
                {category}
              </option>
            )
          )}
        </select>
      </div>

      <h1 className="text-3xl font-bold mb-8">
        Latest Products
      </h1>

      {filteredProducts.length ===
      0 ? (
        <div className="text-center mt-20">
          <h2 className="text-2xl font-semibold">
            No products found
          </h2>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(
            (product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            )
          )}
        </div>
      )}
    </MainLayout>
  )
}

export default Home

