import { Card, Grid } from '@mui/material';

import Layout from './Layout';

export default function GridPage() {
  return (
    <Layout>
      <Grid container spacing={2}>
        <Grid size={8}>
          <Card className="p-4">size=8</Card>
        </Grid>
        <Grid size={4}>
          <Card className="p-4">size=4</Card>
        </Grid>
        <Grid size={4}>
          <Card className="p-4">size=4</Card>
        </Grid>
        <Grid size={8}>
          <Card className="p-4">size=8</Card>
        </Grid>
      </Grid>
    </Layout>
  );
}
