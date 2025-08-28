import { QueryKeyPrefix } from "@/constants/query-keys.constants"
import { useQuery } from "@tanstack/react-query"

import { GetUser } from "@/api/users/users"

/*
 * Fetch a user by ID
 * @param id User ID
 * @returns Axios response with user data
 */
export const useGetUser = (id: string) => {
  return useQuery({
    queryKey: [QueryKeyPrefix.USER, id],
    queryFn: async () => {
      const user = await GetUser(id)
      return user.data
    },
    enabled: !!id,
  })
}
