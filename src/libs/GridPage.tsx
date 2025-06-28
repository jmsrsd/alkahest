import { Card, Grid } from "@mui/material";

import ReactLayout from "./ReactLayout";

export default function GridPage() {
  return (
    <ReactLayout>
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
    </ReactLayout>
  );
}
