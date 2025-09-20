
import React from 'react';
import { Typography, Button, Paper, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Upload healthcare requirements and generate compliant test cases in minutes.
      </Typography>
      <Box sx={{ mt: 4 }}>
        <Button variant="contained" color="primary" size="large" onClick={() => navigate('/upload')}>
          Upload Requirements
        </Button>
        <Button variant="outlined" color="secondary" size="large" sx={{ ml: 2 }} onClick={() => navigate('/integrations')}>
          Connect to ALM Tool
        </Button>
      </Box>
      <Box sx={{ mt: 4, p: 2, border: '1px dashed grey', borderRadius: '4px' }}>
        <Typography variant="subtitle1">Agents Ready: Requirement Analyzer, Test Generator, Compliance Mapper.</Typography>
      </Box>
    </Paper>
  );
}
