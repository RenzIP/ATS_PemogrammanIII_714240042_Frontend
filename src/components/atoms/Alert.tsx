import MuiAlert from '@mui/material/Alert'
import { AlertCircle } from 'lucide-react'

interface AlertProps {
  message: string
}

export function Alert({ message }: AlertProps) {
  return (
    <MuiAlert className="alert" icon={<AlertCircle size={18} />} severity="warning" role="alert">
      {message}
    </MuiAlert>
  )
}
