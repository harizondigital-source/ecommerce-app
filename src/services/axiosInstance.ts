import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: 'https://fakestoreapi.com',
})

axiosInstance.interceptors.request.use(
  (config) => {
    const user = localStorage.getItem('user')

    if (user) {
      const parsedUser = JSON.parse(user)

      config.headers.Authorization = `Bearer ${parsedUser.token}`
    }

    return config
  },

  (error) => {
    return Promise.reject(error)
  }
)

export default axiosInstance

