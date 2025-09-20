import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Container, CssBaseline, Paper, ThemeProvider, createTheme } from '@mui/material';
import Requirements from './components/Requirements';
import TestCases from './components/TestCases';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    background: {
      default: '#f4f6f8',
    },
  },
});

function App() {
  const [testCases, setTestCases] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">AI-Powered Test Case Generator</Typography>
        </Toolbar>
      </AppBar>
      <Container component="main" sx={{ mt: 4, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
          <Requirements setTestCases={setTestCases} setLoading={setLoading} />
        </Paper>
        <Paper elevation={3} sx={{ p: 3 }}>
          <TestCases testCases={testCases} loading={loading} />
        </Paper>
      </Container>
    </ThemeProvider>
  );
}

export default App;
