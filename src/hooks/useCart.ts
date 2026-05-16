import { useMemo } from 'react'

import { useAppSelector } from './reduxHooks'

const useCart = () => {
  const cartItems = useAppSelector(
    (state) => state.cart.items
  )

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

  const total = useMemo(() => {
    return subtotal + tax
  }, [subtotal, tax])

  const totalQuantity = useMemo(() => {
    return cartItems.reduce(
      (acc, item) =>
        acc + item.quantity,
      0
    )
  }, [cartItems])

  return {
    cartItems,
    subtotal,
    tax,
    total,
    totalQuantity,
  }
}

export default useCart

