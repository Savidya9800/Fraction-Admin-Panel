// This file contains TypeScript type definitions for various entities used in the application.

import { AxiosResponse as Response } from "axios"

// Define the SiteConfig type
// This type represents the configuration of the site, including its name, description, URL, and Open Graph image.
export type SiteConfig = {
  name: string
  description: string
  url: string
  ogImage: string
}

// AxiosResponse type
// This type extends the Response type from axios to include a generic type parameter T.
export type AxiosResponse<T> = Response<T>

// User type
// This type represents a user object, including its ID, name, email, and image URL.
export type User = {
  id: string
  name: string
  email: string
  image: string
}
