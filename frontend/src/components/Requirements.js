import React, { useState } from 'react';
import { Button, TextField, Box, Typography, Checkbox, FormGroup, FormControlLabel, CircularProgress } from '@mui/material';
import { generateTestCases } from '../services/api';

const regulationsList = [
  'FDA 21 CFR Part 820',
  'ISO 13485',
  'IEC 62304',
  'ISO 9001',
  'ISO 27001',
  'GDPR'
];

function Requirements({ setTestCases, setLoading }) {
  const [file, setFile] = useState(null);
  const [selectedRegs, setSelectedRegs] = useState([]);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleRegChange = (event) => {
    const { name, checked } = event.target;
    setSelectedRegs(prev => 
      checked ? [...prev, name] : prev.filter(reg => reg !== name)
    );
  };

  const handleSubmit = async () => {
    if (!file || selectedRegs.length === 0) {
      alert('Please select a file and at least one regulation.');
      return;
    }
    setLoading(true);
    try {
      const result = await generateTestCases(file, selectedRegs);
      if (result.test_cases) {
        setTestCases(result.test_cases);
      } else {
        alert(result.error || 'An error occurred.');
      }
    } catch (error) {
      alert('Failed to generate test cases.');
    }
    setLoading(false);
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>1. Upload Requirements</Typography>
      <TextField type="file" onChange={handleFileChange} fullWidth sx={{ mb: 2 }} />
      
      <Typography variant="h5" gutterBottom>2. Select Regulations</Typography>
      <FormGroup sx={{ mb: 2, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
        {regulationsList.map(reg => (
          <FormControlLabel
            key={reg}
            control={<Checkbox checked={selectedRegs.includes(reg)} onChange={handleRegChange} name={reg} />}
            label={reg}
          />
        ))}
      </FormGroup>

      <Button variant="contained" onClick={handleSubmit} disabled={!file || selectedRegs.length === 0}>
        Generate Test Cases
      </Button>
    </Box>
  );
}

export default Requirements;
