import React from 'react';
import { Typography, Paper, Grid, Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { Sankey, Tooltip, ResponsiveContainer } from 'recharts';

// --- Mock Data ---
const metrics = [
  { title: 'Total Requirements', value: 120 },
  { title: 'Test Cases Generated', value: 340 },
  { title: 'Coverage', value: '98%' },
  { title: 'Compliance Gaps', value: 2, color: 'error.main' },
];

const sankeyData = {
  nodes: [
    { name: 'REQ-45' }, { name: 'REQ-46' }, { name: 'REQ-47' },
    { name: 'TC-001' }, { name: 'TC-002' }, { name: 'TC-003' },
    { name: 'IEC-62304' }, { name: 'FDA-21 CFR 11' },
  ],
  links: [
    { source: 0, target: 3, value: 1 },
    { source: 1, target: 4, value: 1 },
    { source: 2, target: 5, value: 1 },
    { source: 3, target: 6, value: 1 },
    { source: 4, target: 7, value: 1 },
    { source: 5, target: 6, value: 1 },
  ],
};

const matrixRows = [
  { reqId: 'REQ-45', testId: 'TC-001', regId: 'IEC-62304-5.3', status: 'Approved', statusColor: 'success.main' },
  { reqId: 'REQ-46', testId: 'TC-002', regId: 'FDA-21 CFR 11', status: 'Approved', statusColor: 'success.main' },
  { reqId: 'REQ-47', testId: 'TC-003', regId: 'IEC-62304-5.3', status: 'Draft', statusColor: 'warning.main' },
  { reqId: 'REQ-48', testId: 'N/A', regId: 'N/A', status: 'Gap', statusColor: 'error.main' },
];

// --- Components ---

const MetricCard = ({ title, value, color = 'text.primary' }) => (
  <Card>
    <CardContent sx={{ textAlign: 'center' }}>
      <Typography variant="h6" color="text.secondary">{title}</Typography>
      <Typography variant="h4" sx={{ color }}>{value}</Typography>
    </CardContent>
  </Card>
);

export default function DashboardPage() {
  return (
    <Grid container spacing={3}>
      {/* Metrics Section */}
      {metrics.map((metric) => (
        <Grid item xs={12} sm={6} md={3} key={metric.title}>
          <MetricCard title={metric.title} value={metric.value} color={metric.color} />
        </Grid>
      ))}

      {/* Sankey Chart Section */}
      <Grid item xs={12}>
        <Paper elevation={3} sx={{ p: 2, height: 400 }}>
          <Typography variant="h6" gutterBottom>Traceability Flow (Requirement → Test Case → Regulation)</Typography>
          <ResponsiveContainer width="100%" height="90%">
            <Sankey
              data={sankeyData}
              node={{ stroke: '#777', strokeWidth: 2 }}
              link={{ stroke: '#1a73e8', strokeOpacity: 0.5 }}
            >
              <Tooltip />
            </Sankey>
          </ResponsiveContainer>
        </Paper>
      </Grid>

      {/* Matrix Table Section */}
      <Grid item xs={12}>
        <Paper elevation={3} sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Compliance Matrix</Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Requirement ID</TableCell>
                  <TableCell>Test Case ID</TableCell>
                  <TableCell>Regulation ID</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {matrixRows.map((row) => (
                  <TableRow key={row.reqId}>
                    <TableCell>{row.reqId}</TableCell>
                    <TableCell>{row.testId}</TableCell>
                    <TableCell>{row.regId}</TableCell>
                    <TableCell sx={{ color: row.statusColor, fontWeight: 'bold' }}>{row.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>
    </Grid>
  );
}