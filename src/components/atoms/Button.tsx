import MuiButton, { type ButtonProps as MuiButtonProps } from '@mui/material/Button'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps extends Omit<MuiButtonProps, 'variant' | 'color'> {
  variant?: ButtonVariant
}

export function Button({ children, variant = 'secondary', className = '', ...props }: ButtonProps) {
  const muiVariant = variant === 'primary' ? 'contained' : variant === 'secondary' ? 'outlined' : 'text'

  return (
    <MuiButton className={`btn btn-${variant} ${className}`.trim()} variant={muiVariant} color="primary" {...props}>
      {children}
    </MuiButton>
  )
}
