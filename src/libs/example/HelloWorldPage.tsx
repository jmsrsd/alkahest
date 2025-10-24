import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import Layout from '../common/Layout';

export default function HelloWorldPage() {
  return (
    <Layout prefersDark={false}>
      <Container>
        <Typography variant="h4">{`Hello, World!`}</Typography>
      </Container>
    </Layout>
  );
}
