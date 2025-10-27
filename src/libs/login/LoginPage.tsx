import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import InputLabel from '@mui/material/InputLabel';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import Layout from '../common/Layout';

export default function LoginPage() {
  return (
    <Layout prefersDark={false}>
      <Container className="flex flex-col items-center justify-center h-screen">
        <Card
          sx={{
            width: '32rem',
          }}
          variant="outlined"
          className="flex flex-col p-12 gap-6"
        >
          <div className="flex flex-col w-full">
            <Typography>{`Masuk ke Rakamin`}</Typography>
            <Typography>{`Belum punya akun? Daftar menggunakan email`}</Typography>
          </div>
          <div className="flex flex-col w-full">
            <InputLabel
              className="pb-3"
              htmlFor="email"
            >{`Alamat email`}</InputLabel>
            <TextField
              autoFocus
              required
              id="email"
              name="email"
              type="text"
              fullWidth
              variant="outlined"
            />
          </div>
          <Button
            variant="contained"
            onClick={function () {
              window.location.href = '/register';
            }}
          >
            <Typography>{`Kirim link`}</Typography>
          </Button>
          <div className="w-full flex flex-row gap-6 items-center">
            <Divider className="flex flex-1" />
            <Typography className="flex flex-none">{`or`}</Typography>
            <Divider className="flex flex-1" />
          </div>
          <Button variant="contained">
            <Typography>{`Masuk dengan kata sandi`}</Typography>
          </Button>
          <Button variant="contained">
            <Typography>{`Daftar dengan Google`}</Typography>
          </Button>
        </Card>
      </Container>
    </Layout>
  );
}
