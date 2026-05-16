import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface User {
  email: string
  token: string
}

interface AuthState {
  user: User | null
}

const savedUser = localStorage.getItem('user')

const initialState: AuthState = {
  user: savedUser ? JSON.parse(savedUser) : null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload

      localStorage.setItem(
        'user',
        JSON.stringify(action.payload)
      )
    },

    logout: (state) => {
      state.user = null

      localStorage.removeItem('user')
    },
  },
})

export const { login, logout } = authSlice.actions

export default authSlice.reducer