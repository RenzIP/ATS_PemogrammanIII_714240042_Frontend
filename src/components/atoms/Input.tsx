import TextField from '@mui/material/TextField'
import type { ChangeEvent } from 'react'

interface InputProps {
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  className?: string
  type?: string
  id?: string
  name?: string
  'aria-label'?: string
}

export function Input({ className = '', ...props }: InputProps) {
  return (
    <TextField
      className={`input ${className}`.trim()}
      size="small"
      variant="outlined"
      fullWidth
      {...props}
      onChange={(event) => props.onChange(event as ChangeEvent<HTMLInputElement>)}
    />
  )
}
