import React from 'react';
import { Typography, Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress } from '@mui/material';

function TestCases({ testCases, loading }) {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>3. Generated Test Cases</Typography>
      {loading ? (
        <CircularProgress />
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Requirement</TableCell>
                <TableCell>Steps</TableCell>
                <TableCell>Expected Result</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {testCases.map((tc) => (
                <TableRow key={tc.id}>
                  <TableCell>{tc.id}</TableCell>
                  <TableCell>{tc.requirement}</TableCell>
                  <TableCell>{tc.steps.join('\n')}</TableCell>
                  <TableCell>{tc.expected_result}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}

export default TestCases;
