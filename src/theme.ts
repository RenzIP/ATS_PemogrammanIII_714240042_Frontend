import { createTheme } from '@mui/material/styles'

export const appTheme = createTheme({
  palette: {
    primary: {
      main: '#0f766e',
      dark: '#115e59',
    },
    secondary: {
      main: '#2563eb',
    },
    warning: {
      main: '#b7791f',
    },
    background: {
      default: '#f3f5f7',
      paper: '#ffffff',
    },
    text: {
      primary: '#16202a',
      secondary: '#657480',
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    button: {
      fontWeight: 760,
      textTransform: 'none',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          minWidth: 38,
          minHeight: 38,
          boxShadow: 'none',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: '#ffffff',
        },
        input: {
          paddingTop: 10,
          paddingBottom: 10,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          height: 26,
          borderRadius: 999,
          fontWeight: 800,
          textTransform: 'capitalize',
        },
      },
    },
  },
})
