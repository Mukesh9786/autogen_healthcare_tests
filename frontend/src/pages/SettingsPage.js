
import React from 'react';
import { Typography, Paper } from '@mui/material';

export default function SettingsPage() {
  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Settings
      </Typography>
      <Typography>This is where user settings and application configurations will go.</Typography>
    </Paper>
  );
}
