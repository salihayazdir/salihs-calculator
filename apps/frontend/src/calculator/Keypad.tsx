import type { BinaryOp, UnaryOp } from './types'
import { Key } from './Key'

type KeypadProps = {
  advanced: boolean
  disabled?: boolean
  /** Unary ops apply only to a standalone value, not mid-expression. */
  unaryDisabled?: boolean
  onDigit: (digit: string) => void
  onDecimal: () => void
  onClear: () => void
  onBinaryOp: (op: BinaryOp) => void
  onUnaryOp: (op: UnaryOp) => void
  onEquals: () => void
}

export function Keypad({
  advanced,
  disabled = false,
  unaryDisabled = false,
  onDigit,
  onDecimal,
  onClear,
  onBinaryOp,
  onUnaryOp,
  onEquals,
}: KeypadProps) {
  return (
    <div className="flex flex-col gap-2">
      {advanced ? (
        <div className="grid grid-cols-4 gap-2">
          <Key
            label="xʸ"
            variant="op"
            disabled={disabled}
            onClick={() => onBinaryOp('power')}
          />
          <Key
            label="√"
            variant="op"
            disabled={disabled || unaryDisabled}
            onClick={() => onUnaryOp('sqrt')}
          />
          <Key
            label="%"
            variant="op"
            disabled={disabled || unaryDisabled}
            onClick={() => onUnaryOp('percentage')}
          />
          <div aria-hidden className="min-h-11" />
        </div>
      ) : null}

      <div className="grid grid-cols-4 gap-2">
        <Key
          label="C"
          variant="danger"
          disabled={disabled}
          onClick={onClear}
        />
        <div aria-hidden className="min-h-11" />
        <div aria-hidden className="min-h-11" />
        <Key
          label="÷"
          variant="op"
          disabled={disabled}
          onClick={() => onBinaryOp('divide')}
        />

        <Key label="7" disabled={disabled} onClick={() => onDigit('7')} />
        <Key label="8" disabled={disabled} onClick={() => onDigit('8')} />
        <Key label="9" disabled={disabled} onClick={() => onDigit('9')} />
        <Key
          label="×"
          variant="op"
          disabled={disabled}
          onClick={() => onBinaryOp('multiply')}
        />

        <Key label="4" disabled={disabled} onClick={() => onDigit('4')} />
        <Key label="5" disabled={disabled} onClick={() => onDigit('5')} />
        <Key label="6" disabled={disabled} onClick={() => onDigit('6')} />
        <Key
          label="−"
          variant="op"
          disabled={disabled}
          onClick={() => onBinaryOp('subtract')}
        />

        <Key label="1" disabled={disabled} onClick={() => onDigit('1')} />
        <Key label="2" disabled={disabled} onClick={() => onDigit('2')} />
        <Key label="3" disabled={disabled} onClick={() => onDigit('3')} />
        <Key
          label="+"
          variant="op"
          disabled={disabled}
          onClick={() => onBinaryOp('add')}
        />

        <Key
          label="0"
          span={2}
          disabled={disabled}
          onClick={() => onDigit('0')}
        />
        <Key label="." disabled={disabled} onClick={onDecimal} />
        <Key
          label="="
          variant="equals"
          disabled={disabled}
          onClick={onEquals}
        />
      </div>
    </div>
  )
}
