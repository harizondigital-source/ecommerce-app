
import { useNavigate } from 'react-router-dom'

import MainLayout from '../layouts/MainLayout'

import {
  useAppDispatch,
  useAppSelector,
} from '../hooks/reduxHooks'

import { clearCart } from '../redux/slices/cartSlice'

const Checkout = () => {
  const navigate = useNavigate()

  const dispatch = useAppDispatch()

  const cartItems = useAppSelector(
    (state) => state.cart.items
  )

  const subtotal = cartItems.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  )

  const tax = subtotal * 0.18

  const discount = subtotal * 0.1

  const total =
    subtotal + tax - discount

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto border p-8 rounded-xl shadow-sm">
        <h1 className="text-3xl font-bold mb-8">
          Checkout Summary
        </h1>

        <div className="space-y-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between border-b pb-4"
            >
              <div>
                <h2 className="font-bold">
                  {item.title}
                </h2>

                <p>
                  Quantity:
                  {item.quantity}
                </p>
              </div>

              <p className="font-bold">
                $
                {(
                  item.price *
                  item.quantity
                ).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          <p>
            Subtotal:
            <span className="float-right">
              ${subtotal.toFixed(2)}
            </span>
          </p>

          <p>
            GST:
            <span className="float-right">
              ${tax.toFixed(2)}
            </span>
          </p>

          <p>
            Discount:
            <span className="float-right text-green-600">
              -${discount.toFixed(2)}
            </span>
          </p>

          <hr />

          <p className="text-2xl font-bold">
            Final Total:
            <span className="float-right">
              ${total.toFixed(2)}
            </span>
          </p>
        </div>

        <button
          onClick={() => {
            dispatch(clearCart())

            navigate('/order-success')
          }}
          className="w-full bg-green-600 text-white py-4 rounded-xl mt-8 text-lg font-bold"
        >
          Place Order
        </button>
      </div>
    </MainLayout>
  )
}

export default Checkout
