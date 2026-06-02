import { forwardRef, useState } from 'react'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label:    string
  error?:   string | undefined
  showToggle?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, showToggle, type, ...props }, ref) => {
    const [show, setShow] = useState(false)
    const inputType = showToggle ? (show ? 'text' : 'password') : type

    return (
      <div className="flex flex-col gap-1.5">
        <label className="label">{label}</label>
        <div className="relative">
          <input
            ref={ref}
            type={inputType}
            className={`input-field ${error ? 'error' : ''} ${showToggle ? 'pr-10' : ''}`}
            {...props}
          />
          {showToggle && (
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors text-xs font-mono"
            >
              {show ? 'hide' : 'show'}
            </button>
          )}
        </div>
        {error && (
          <p className="error-msg">
            <span>⚠</span> {error}
          </p>
        )}
      </div>
    )
  },
)

Input.displayName = 'Input'
