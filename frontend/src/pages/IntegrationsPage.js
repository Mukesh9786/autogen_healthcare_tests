
import React from 'react';
import { Typography, Paper } from '@mui/material';

export default function IntegrationsPage() {
  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Integrations
      </Typography>
      <Typography>This is where the card-based grid for integration status and logs will be displayed.</Typography>
    </Paper>
  );
}
