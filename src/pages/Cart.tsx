import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'

import MainLayout from '../layouts/MainLayout'

import {
  useAppDispatch,
  useAppSelector,
} from '../hooks/reduxHooks'

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from '../redux/slices/cartSlice'

import { coupons } from '../utils/coupons'

const Cart = () => {
  const cartItems = useAppSelector(
    (state) => state.cart.items
  )

  const dispatch = useAppDispatch()

  const [couponCode, setCouponCode] =
    useState('')

  const [discount, setDiscount] =
    useState(0)

  const [couponMessage, setCouponMessage] =
    useState('')

  const subtotal = useMemo(() => {
    return cartItems.reduce(
      (acc, item) =>
        acc + item.price * item.quantity,
      0
    )
  }, [cartItems])

  const tax = useMemo(() => {
    return subtotal * 0.18
  }, [subtotal])

  const discountAmount = useMemo(() => {
    return (subtotal * discount) / 100
  }, [subtotal, discount])

  const total = useMemo(() => {
    return subtotal + tax - discountAmount
  }, [subtotal, tax, discountAmount])

  const applyCoupon = () => {
    const foundCoupon = coupons.find(
      (coupon) =>
        coupon.code ===
        couponCode.toUpperCase()
    )

    if (!foundCoupon) {
      setCouponMessage(
        'Invalid coupon code'
      )

      setDiscount(0)

      return
    }

    const currentDate = new Date()

    const expiryDate = new Date(
      foundCoupon.expiry
    )

    if (currentDate > expiryDate) {
      setCouponMessage('Coupon expired')

      setDiscount(0)

      return
    }

    const hasEligibleProduct =
      foundCoupon.category === 'all' ||
      cartItems.some(
        (item) =>
          item.category ===
          foundCoupon.category
      )

    if (!hasEligibleProduct) {
      setCouponMessage(
        `Coupon valid only for ${foundCoupon.category} category`
      )

      setDiscount(0)

      return
    }

    if (
      subtotal < foundCoupon.minAmount
    ) {
      setCouponMessage(
        `Minimum cart value should be $${foundCoupon.minAmount}`
      )

      setDiscount(0)

      return
    }

    setDiscount(foundCoupon.discount)

    setCouponMessage(
      `Coupon applied successfully (${foundCoupon.discount}% OFF)`
    )
  }

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center mt-20">
          <h2 className="text-2xl font-semibold">
            Your cart is empty
          </h2>

          <Link
            to="/"
            className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-lg"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row items-center justify-between border p-4 rounded-xl shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-24 w-24 object-contain"
                  />

                  <div>
                    <h2 className="font-bold max-w-xs">
                      {item.title}
                    </h2>

                    <p className="text-green-600 font-semibold mt-2">
                      ${item.price}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-4 md:mt-0">
                  <button
                    onClick={() =>
                      dispatch(
                        decreaseQuantity(
                          item.id
                        )
                      )
                    }
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    -
                  </button>

                  <span className="font-bold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      dispatch(
                        increaseQuantity(
                          item.id
                        )
                      )
                    }
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    +
                  </button>
                </div>

                <div className="mt-4 md:mt-0">
                  <p className="font-bold text-lg">
                    $
                    {(
                      item.price *
                      item.quantity
                    ).toFixed(2)}
                  </p>
                </div>

                <button
                  onClick={() =>
                    dispatch(
                      removeFromCart(
                        item.id
                      )
                    )
                  }
                  className="bg-red-500 text-white px-4 py-2 rounded mt-4 md:mt-0"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="border p-6 rounded-xl h-fit shadow-sm">
            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">
              <p>
                Subtotal
                <span className="float-right font-semibold">
                  ${subtotal.toFixed(2)}
                </span>
              </p>

              <p>
                GST (18%)
                <span className="float-right font-semibold">
                  ${tax.toFixed(2)}
                </span>
              </p>

              <p>
                Discount
                <span className="float-right text-green-600 font-semibold">
                  -$
                  {discountAmount.toFixed(
                    2
                  )}
                </span>
              </p>

              <hr />

              <p className="text-2xl font-bold">
                Total
                <span className="float-right">
                  ${total.toFixed(2)}
                </span>
              </p>
            </div>

            <div className="mt-6">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={(e) =>
                  setCouponCode(
                    e.target.value
                  )
                }
                className="w-full border p-3 rounded-lg"
              />

              <button
                onClick={applyCoupon}
                className="w-full bg-black text-white py-3 rounded-lg mt-3"
              >
                Apply Coupon
              </button>

              {couponMessage && (
                <p className="mt-3 text-sm">
                  {couponMessage}
                </p>
              )}
            </div>

            <Link
              to="/checkout"
              className="block w-full bg-green-600 text-white text-center py-3 rounded-lg mt-6 font-semibold"
            >
              Proceed To Checkout
            </Link>
          </div>
        </div>
      )}
    </MainLayout>
  )
}

export default Cart

