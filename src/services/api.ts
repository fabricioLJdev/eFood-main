import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

type Products = {
  id: number
  price: number
}

type PurchasePayload = {
  products: Products[]
  delivery: {
    receiver: string
    address: {
      description: string
      city: string
      zipCode: string
      number: number
      complement: string
    }
  }
  payment: {
    card: {
      name: string
      number: string
      code: number
      expires: {
        month: number
        year: number
      }
    }
  }
}

type PurchaseResponse = {
  orderId: string
}

const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://ebac-fake-api.vercel.app/api/efood/'
  }),
  endpoints: (builder) => ({
    getRestaurantes: builder.query<RestauranteDetalhado[], void>({
      query: () => 'https://ebac-fake-api.vercel.app/api/efood/restaurantes'
    }),
    getPerfil: builder.query<RestauranteDetalhado, string>({
      query: (id) =>
        `https://ebac-fake-api.vercel.app/api/efood/restaurantes/${id}`
    }),
    purchase: builder.mutation<PurchaseResponse, PurchasePayload>({
      query: (body) => ({
        url: 'https://ebac-fake-api.vercel.app/api/efood/checkout',
        method: 'POST',
        body
      })
    })
  })
})

export const {
  useGetRestaurantesQuery,
  useGetPerfilQuery,
  usePurchaseMutation
} = api

export default api
