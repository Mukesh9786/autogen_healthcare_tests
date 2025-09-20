
import React, { useState, useCallback } from 'react';
import { Typography, Paper, Button, Box, FormGroup, FormControlLabel, Checkbox, CircularProgress, List, ListItem, ListItemText, ListItemAvatar, Avatar } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import DescriptionIcon from '@mui/icons-material/Description';
import { useDropzone } from 'react-dropzone';

const regulationsList = ['FDA (21 CFR Part 11)', 'IEC 62304', 'ISO 13485', 'GDPR'];

export default function UploadPage() {
  const [files, setFiles] = useState([]);
  const [regulations, setRegulations] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onDrop = useCallback((acceptedFiles) => {
    setFiles(acceptedFiles);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop, 
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
    }
  });

  const handleRegulationChange = (event) => {
    setRegulations({
      ...regulations,
      [event.target.name]: event.target.checked,
    });
  };

  const handleSubmit = async () => {
    if (files.length === 0) {
      setError('Please select a file to upload.');
      return;
    }
    setError('');

    const formData = new FormData();
    formData.append('file', files[0]);
    const selectedRegulations = Object.keys(regulations).filter((key) => regulations[key]);
    selectedRegulations.forEach(reg => formData.append('regulations', reg));

    // Navigate immediately to show loading state
    navigate('/test-cases', { state: { loading: true } });

    try {
      const response = await axios.post('http://localhost:8000/api/generate-test-cases', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (response.data.error) {
        throw new Error(response.data.error);
      }
      // Navigate again with the final data
      navigate('/test-cases', { state: { testCases: response.data.test_cases } });
    } catch (err) {
      console.error(err);
      // Navigate again with the error message
      navigate('/test-cases', { state: { error: err.message } });
    }
  };

  const fileList = files.map(file => (
    <ListItem key={file.path}>
      <ListItemAvatar>
        <Avatar><DescriptionIcon /></Avatar>
      </ListItemAvatar>
      <ListItemText primary={file.path} secondary={`${(file.size / 1024).toFixed(2)} KB`} />
    </ListItem>
  ));

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>Upload Requirements Document</Typography>
      
      <Box {...getRootProps()} sx={{
        border: `2px dashed ${isDragActive ? '#1a73e8' : 'grey'}`,
        borderRadius: '4px', p: 4, textAlign: 'center', cursor: 'pointer', mb: 3, backgroundColor: isDragActive ? '#e3f2fd' : 'transparent'
      }}>
        <input {...getInputProps()} />
        <Typography>Drag & drop a .pdf, .docx, or .txt file here, or click to select a file</Typography>
      </Box>

      {files.length > 0 && <List>{fileList}</List>}

      <Typography variant="h6" sx={{ mt: 3 }}>Select Regulatory Framework(s)</Typography>
      <FormGroup sx={{ mb: 3, pl: 1 }}>
        {regulationsList.map((reg) => (
          <FormControlLabel
            key={reg}
            control={<Checkbox checked={regulations[reg] || false} onChange={handleRegulationChange} name={reg} />}
            label={reg}
          />
        ))}
      </FormGroup>

      <Box sx={{ position: 'relative' }}>
        <Button 
          variant="contained" 
          color="primary" 
          size="large" 
          disabled={loading || files.length === 0}
          onClick={handleSubmit}
        >
          Generate Test Cases
        </Button>
        {loading && <CircularProgress size={24} sx={{ position: 'absolute', top: '50%', left: '50%', mt: '-12px', ml: '-12px'}} />}
      </Box>

      {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
    </Paper>
  );
}
