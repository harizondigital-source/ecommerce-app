import { useForm } from 'react-hook-form'

import {
  useNavigate,
  Link,
  useLocation,
} from 'react-router-dom'

import MainLayout from '../layouts/MainLayout'

import { useAppDispatch } from '../hooks/reduxHooks'

import { login } from '../redux/slices/authSlice'

interface LoginForm {
  email: string
  password: string
}

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>()

  const dispatch =
    useAppDispatch()

  const navigate =
    useNavigate()

  const location =
    useLocation()

  const from =
    location.state?.from
      ?.pathname || '/'

  const onSubmit = (
    data: LoginForm
  ) => {
    const fakeToken =
      'jwt-token-demo'

    dispatch(
      login({
        email: data.email,
        token: fakeToken,
      })
    )

    navigate(from, {
      replace: true,
    })
  }

  return (
    <MainLayout>
      <div className="max-w-md mx-auto border p-8 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Login
        </h1>

        <form
          onSubmit={handleSubmit(
            onSubmit
          )}
          className="space-y-4"
        >
          <div>
            <input
              type="email"
              placeholder="Email"
              className="w-full border p-3 rounded-lg"
              {...register(
                'email',
                {
                  required:
                    'Email is required',
                }
              )}
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {
                  errors.email
                    .message
                }
              </p>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              className="w-full border p-3 rounded-lg"
              {...register(
                'password',
                {
                  required:
                    'Password is required',

                  minLength: {
                    value: 6,

                    message:
                      'Password must be at least 6 characters',
                  },
                }
              )}
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {
                  errors
                    .password
                    .message
                }
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-center">
          Don’t have an account?

          <Link
            to="/register"
            className="text-blue-600 ml-2"
          >
            Register
          </Link>
        </p>
      </div>
    </MainLayout>
  )
}

export default Login

