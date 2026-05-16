import axios from './axiosInstance'
import type { Product } from '../types/product'

const BASE_URL = 'https://fakestoreapi.com/products'

export const getAllProducts = async (): Promise<Product[]> => {
  const response = await axios.get(BASE_URL)
  return response.data
}

export const getSingleProduct = async (id: string) => {
  const response = await axios.get(`${BASE_URL}/${id}`)
  return response.data
}