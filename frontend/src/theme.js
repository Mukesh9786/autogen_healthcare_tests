
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#1a73e8', // Google Blue
    },
    secondary: {
      main: '#0a9396', // Fluent Teal
    },
    background: {
      default: '#f9f9f9',
    },
    success: {
      main: '#34a853', // Green
    },
    error: {
      main: '#d93025', // Red
    },
    warning: {
      main: '#fbbc05', // Amber
    },
  },
  typography: {
    fontFamily: [
      'Google Sans',
      'Segoe UI',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          '&:hover': {
            boxShadow: '0 6px 12px rgba(0,0,0,0.15)',
          },
        },
      },
    },
  },
});
