export const BINARY_OPS = [
  'add',
  'subtract',
  'multiply',
  'divide',
  'power',
] as const

export const UNARY_OPS = ['sqrt', 'percentage'] as const

export type BinaryOp = (typeof BINARY_OPS)[number]
export type UnaryOp = (typeof UNARY_OPS)[number]
export type Op = BinaryOp | UnaryOp

export type CalculatorState = {
  current: string
  left: string | null
  op: BinaryOp | null
  /** True after an operator until the next digit/decimal starts the right operand. */
  waitingForOperand: boolean
}

export const OP_LABELS: Record<Op, string> = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
  power: 'xʸ',
  sqrt: '√',
  percentage: '%',
}

export function isBinaryOp(op: Op): op is BinaryOp {
  return (BINARY_OPS as readonly string[]).includes(op)
}

export function isUnaryOp(op: Op): op is UnaryOp {
  return (UNARY_OPS as readonly string[]).includes(op)
}
