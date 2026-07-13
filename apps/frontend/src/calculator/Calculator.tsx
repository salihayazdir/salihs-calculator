import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'

import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import {
  calculateBinary,
  calculateUnary,
  getErrorMessage,
} from '@/lib/api'

import { Display } from './Display'
import { Keypad } from './Keypad'
import {
  appendDecimal,
  appendDigit,
  applyChainResult,
  applyResult,
  clear,
  getExpression,
  hasPendingBinary,
  initialState,
  parseOperand,
  setBinaryOp,
} from './state'
import type { BinaryOp, CalculatorState, UnaryOp } from './types'
import { isBinaryOp } from './types'

type MutationVars = {
  op: BinaryOp | UnaryOp
  a: number
  b?: number
  /** When set, success chains into the next operator instead of finishing with `=`. */
  chainOp?: BinaryOp
}

export function Calculator() {
  const [advanced, setAdvanced] = useState(false)
  const [state, setState] = useState<CalculatorState>(initialState)
  const [error, setError] = useState<string | null>(null)

  const mutation = useMutation({
    mutationFn: async ({ op, a, b }: MutationVars) => {
      if (isBinaryOp(op)) {
        return calculateBinary(op, a, b!)
      }

      return calculateUnary(op, a)
    },
    onSuccess: (data, variables) => {
      setError(null)
      if (variables.chainOp) {
        setState(applyChainResult(data.result, variables.chainOp))
        return
      }

      setState((current) => applyResult(current, data.result))
    },
    onError: (mutationError) => {
      setError(getErrorMessage(mutationError))
    },
  })

  const disabled = mutation.isPending

  const runUnary = (op: UnaryOp) => {
    const operand = parseOperand(state.current)
    if (operand === null) {
      setError('Enter a valid number')
      return
    }

    setError(null)
    mutation.mutate({ op, a: operand })
  }

  const runEquals = () => {
    if (state.left === null || state.op === null) {
      return
    }

    const left = parseOperand(state.left)
    const right = parseOperand(state.current)

    if (left === null || right === null) {
      setError('Enter a valid expression')
      return
    }

    setError(null)
    mutation.mutate({ op: state.op, a: left, b: right })
  }

  const handleDigit = (digit: string) => {
    setError(null)
    setState((current) => appendDigit(current, digit))
  }

  const handleDecimal = () => {
    setError(null)
    setState((current) => appendDecimal(current))
  }

  const handleClear = () => {
    setError(null)
    setState(clear())
  }

  const handleBinaryOp = (op: BinaryOp) => {
    setError(null)

    // 2 + 3 + → evaluate 2+3 on the server, then continue with 5 +
    if (hasPendingBinary(state)) {
      const left = parseOperand(state.left!)
      const right = parseOperand(state.current)

      if (left === null || right === null) {
        setError('Enter a valid expression')
        return
      }

      mutation.mutate({
        op: state.op!,
        a: left,
        b: right,
        chainOp: op,
      })
      return
    }

    setState((current) => setBinaryOp(current, op))
  }

  return (
    <Card className="w-full max-w-[360px]">
      <CardHeader>
        <CardTitle>Salih's Calculator</CardTitle>
        <CardAction className="flex items-center gap-2">
          <label
            htmlFor="advanced-mode"
            className="text-sm text-muted-foreground"
          >
            Advanced
          </label>
          <Switch
            id="advanced-mode"
            checked={advanced}
            onCheckedChange={setAdvanced}
            disabled={disabled}
          />
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <Display
          expression={getExpression(state)}
          value={state.current}
          error={error}
        />
        <Keypad
          advanced={advanced}
          disabled={disabled}
          unaryDisabled={state.left !== null}
          onDigit={handleDigit}
          onDecimal={handleDecimal}
          onClear={handleClear}
          onBinaryOp={handleBinaryOp}
          onUnaryOp={runUnary}
          onEquals={runEquals}
        />
      </CardContent>
    </Card>
  )
}
