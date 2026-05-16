import { Link } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa'

import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks'
import { logout } from '../redux/slices/authSlice'
import useCart from '../hooks/useCart'
const Navbar = () => {
  // const cartItems = useAppSelector((state) => state.cart.items)

  const user = useAppSelector((state) => state.auth.user)

  const dispatch = useAppDispatch()

const { totalQuantity } = useCart()

  return (
    <nav className="bg-black text-white px-6 py-4 flex items-center justify-between">
      <Link to="/" className="text-2xl font-bold">
        ShopEasy
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/">Home</Link>

        {user ? (
          <button onClick={() => dispatch(logout())}>
            Logout
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}

        <Link to="/cart" className="relative">
          <FaShoppingCart size={22} />

          {totalQuantity > 0 && (
            <span className="absolute -top-3 -right-3 bg-red-500 text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {totalQuantity}
            </span>
          )}
        </Link>
      </div>
    </nav>
  )
}

export default Navbar