import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import { theme } from './theme';
import { AuthCard } from './components/AuthCard';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Premium background glowing animation shapes */}
      <Box className="bg-glow-container">
        <Box className="bg-glow-blob bg-glow-blob-1" />
        <Box className="bg-glow-blob bg-glow-blob-2" />
        <Box className="bg-glow-blob bg-glow-blob-3" />
      </Box>

      {/* Main Container centering the Auth Card */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          minHeight: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          p: 2,
        }}
      >
        <AuthCard />
      </Box>
    </ThemeProvider>
  );
}

export default App;
