import { Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'

const OrderSuccess = () => {
  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto text-center py-20">
        <h1 className="text-5xl font-bold text-green-600">
          Order Successful 🎉
        </h1>

        <p className="text-gray-600 mt-6 text-lg">
          Thank you for your purchase.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-black text-white px-8 py-4 rounded-xl"
        >
          Continue Shopping
        </Link>
      </div>
    </MainLayout>
  )
}

export default OrderSuccess
