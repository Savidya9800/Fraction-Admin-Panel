import axios, { AxiosInstance } from "axios"

import { env } from "@/env.mjs"

const BASE_URL = env.NEXT_PUBLIC_API_URL

/**
 * Returns a configured Axios instance.
 */
const createAxiosInstance = async (): Promise<AxiosInstance> => {
  const axiosInstance = axios.create({
    baseURL: BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
  })

  axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
      return Promise.reject(error)
    }
  )

  return axiosInstance
}

export default createAxiosInstance
