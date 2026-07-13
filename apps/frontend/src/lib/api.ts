import axios, { isAxiosError } from 'axios'

import type { BinaryOp, UnaryOp } from '@/calculator/types'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export type CalculationResult = {
  result: number
}

type NestErrorBody = {
  message?: string | string[]
}

export function getErrorMessage(error: unknown): string {
  if (isAxiosError(error) && error.response?.data) {
    const data = error.response.data as NestErrorBody
    if (Array.isArray(data.message)) {
      return data.message.join(', ')
    }
    if (typeof data.message === 'string') {
      return data.message
    }
  }

  return 'Something went wrong'
}

export async function calculateBinary(
  op: BinaryOp,
  a: number,
  b: number,
): Promise<CalculationResult> {
  const { data } = await api.post<CalculationResult>(`/${op}`, { a, b })
  return data
}

export async function calculateUnary(
  op: UnaryOp,
  a: number,
): Promise<CalculationResult> {
  const { data } = await api.post<CalculationResult>(`/${op}`, { a })
  return data
}
