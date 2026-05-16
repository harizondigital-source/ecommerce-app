import {
  Navigate,
  useLocation,
} from 'react-router-dom'

import type { ReactNode } from 'react'

import { useAppSelector } from '../hooks/reduxHooks'

interface Props {
  children: ReactNode
}

const ProtectedRoute = ({
  children,
}: Props) => {
  const user = useAppSelector(
    (state) => state.auth.user
  )

  const location = useLocation()

  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
        }}
        replace
      />
    )
  }

  return children
}

export default ProtectedRoute

