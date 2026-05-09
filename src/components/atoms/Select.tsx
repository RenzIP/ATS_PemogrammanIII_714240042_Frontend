import FormControl from '@mui/material/FormControl'
import NativeSelect from '@mui/material/NativeSelect'
import type { ChangeEvent } from 'react'

interface SelectOption {
  label: string
  value: string
}

interface SelectProps {
  options: SelectOption[]
  value: string
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void
  className?: string
  'aria-label'?: string
}

export function Select({ options, className = '', onChange, ...props }: SelectProps) {
  return (
    <FormControl className={`select ${className}`.trim()} size="small">
      <NativeSelect {...props} onChange={(event) => onChange(event as ChangeEvent<HTMLSelectElement>)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </NativeSelect>
    </FormControl>
  )
}
