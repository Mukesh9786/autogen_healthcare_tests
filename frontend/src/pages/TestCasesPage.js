import React from 'react';
import { useLocation } from 'react-router-dom';
import { Typography, Paper, Box, Grid, Card, CardContent, CardHeader, Divider, Skeleton } from '@mui/material';

const TestCaseCard = ({ testCase }) => {
  const formatSteps = (steps) => {
    if (!steps) return null;
    return steps.split('\n').map((step, index) => (
      <Typography key={index} variant="body2" component="div">{step}</Typography>
    ));
  };

  return (
    <Card variant="outlined">
      <CardHeader
        title={testCase.test_case}
        subheader={`ID: ${testCase.id}`}
        titleTypographyProps={{ variant: 'h6' }}
      />
      <Divider />
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">Requirement:</Typography>
        <Typography variant="body1" gutterBottom>{testCase.requirement}</Typography>
        
        <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 2 }}>Steps:</Typography>
        {formatSteps(testCase.steps)}

        <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 2 }}>Expected Result:</Typography>
        <Typography variant="body2" gutterBottom>{testCase.expected_result}</Typography>

        {testCase.regulation && (
          <>
            <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 2 }}>Mapped Regulation:</Typography>
            <Typography variant="body2">{testCase.regulation}</Typography>
          </>
        )}
      </CardContent>
    </Card>
  );
};

const LoadingSkeleton = () => (
  <Grid container spacing={3}>
    {[...Array(3)].map((_, i) => (
      <Grid item xs={12} key={i}>
        <Card variant="outlined">
          <CardHeader
            title={<Skeleton variant="text" width="60%" />}
            subheader={<Skeleton variant="text" width="20%" />}
          />
          <Divider />
          <CardContent>
            <Skeleton variant="text" width="80%" />
            <Skeleton variant="text" width="90%" sx={{ mt: 2 }}/>
            <Skeleton variant="text" width="70%" />
            <Skeleton variant="text" width="85%" sx={{ mt: 2 }}/>
          </CardContent>
        </Card>
      </Grid>
    ))}
  </Grid>
);

export default function TestCasesPage() {
  const location = useLocation();
  const { testCases, error, loading } = location.state || {};

  const renderContent = () => {
    if (loading) {
      return <LoadingSkeleton />; 
    }
    if (error) {
      return <Typography color="error" sx={{textAlign: 'center'}}>Error: {error}</Typography>;
    }
    if (testCases && testCases.length > 0) {
      return (
        <Grid container spacing={3}>
          {testCases.map((tc) => (
            <Grid item xs={12} key={tc.id}>
              <TestCaseCard testCase={tc} />
            </Grid>
          ))}
        </Grid>
      );
    }
    return (
      <Typography sx={{textAlign: 'center'}}>
        No test cases found. Go to the 'Upload Requirements' page to generate them.
      </Typography>
    );
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Generated Test Cases
      </Typography>
      <Paper elevation={0} sx={{ p: 2, background: 'transparent' }}>
        {renderContent()}
      </Paper>
    </Box>
  );
}
