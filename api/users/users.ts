import { User } from "@/types"
import { AxiosResponse } from "axios"

import createAxiosInstance from "@/lib/http-instance"

import API from "./constant"

/**
 * Fetch a user by ID
 * @param id User ID
 * @returns Axios response with user data
 */
export const GetUser = async (id: string): Promise<AxiosResponse<User>> => {
  const axiosInstance = await createAxiosInstance()

  const response = await axiosInstance.request({
    url: API.GET_USER.path(id),
    method: API.GET_USER.method,
  })

  return response
}
