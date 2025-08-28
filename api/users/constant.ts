const API = {
  GET_USER: {
    path: (id: string) => `/users/${id}`,
    method: "GET",
  },
}

export default API
