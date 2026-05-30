import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  colorSchemes: {
    // 1. Declare the Light palette properties
    light: {
      palette: {
        primary: {
          main: '#1a237e', // Deep luxury navy
        },
        secondary: {
          main: '#ff9100', // Buriram gold accent
        },
        background: {
          default: '#f5f5f5',
          paper: '#ffffff',
        },
      },
    },
    // 2. Declare the Dark palette properties
    dark: {
      palette: {
        primary: {
          main: '#90caf9', // Softer blue for night reading
        },
        secondary: {
          main: '#ffb74d',
        },
        background: {
          default: '#121212',
          paper: '#1e1e1e',
        },
      },
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none', // Prevents automatic loud capitalized text
        },
      },
    },
  },
});

export default theme;
