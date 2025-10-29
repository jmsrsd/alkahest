import GoogleIcon from '@mui/icons-material/Google';
import KeyIcon from '@mui/icons-material/Key';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import InputLabel from '@mui/material/InputLabel';
import Typography from '@mui/material/Typography';

import { type RootState, useAppDispatch, useAppSelector } from '../app/store';
import Layout from '../common/Layout';
import { type LoginState, parseEmail, sendEmail, setEmail } from './loginSlice';

function EmailFieldErrorIndicator(props: {
  email: string;
  emailValid: boolean;
}) {
  const { email, emailValid } = props;

  if (emailValid) {
    return <></>;
  }

  return (
    <div className="w-full h-5 flex flex-row items-end jutify-start text-[#E11428] gap-1">
      <WarningAmberRoundedIcon className="pt-0.5 w-3 aspect-square" />
      <Typography className="font-normal text-xs leading-5">
        {email !== ``
          ? `Alamat email tidak valid`
          : `Alamat email tidak boleh kosong`}
      </Typography>
    </div>
  );
}

function Body() {
  const { emailUnregistered, loading, email, emailValid }: LoginState =
    useAppSelector(function (state: RootState) {
      return state.login;
    });

  const dispatch = useAppDispatch();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-neutral-50">
      <Card
        sx={{
          width: 'var(--container-lg)',
        }}
        className="flex flex-col p-10 gap-4 bg-white"
      >
        <div className="flex flex-col w-full gap-2">
          <Typography className="font-nunito text-xl font-bold text-[#1D1F20] leading-[30px]">{`Masuk ke Alkahest`}</Typography>
          <span>
            <Typography className="leading-6 font-nunito text-sm font-normal inline text-[#1D1F20]">{`Belum punya akun? `}</Typography>
            <a href="/register">
              <Typography className="leading-6 font-nunito text-sm font-normal inline text-[#01959F]">{`Daftar menggunakan email`}</Typography>
            </a>
          </span>
        </div>
        {emailUnregistered && (
          <Card
            variant="outlined"
            className="h-6 flex flex-row items-center justify-center"
          >
            <span className="text-[#E11428]">
              <Typography className="leading-5 font-nunito text-xs font-normal inline">{`Email ini belum terdaftar sebagai akun di Alkahest Academy. `}</Typography>
              <a href="/register">
                <Typography className="leading-5 font-nunito text-xs font-bold inline">{`Daftar`}</Typography>
              </a>
            </span>
          </Card>
        )}
        <div className="flex flex-col w-full gap-2">
          <InputLabel
            className="text-xs leading-5 font-nunito"
            htmlFor="login_email"
          >{`Alamat email`}</InputLabel>
          <input
            disabled={loading.status}
            autoFocus
            required
            id="login_email"
            name="login_email"
            type="email"
            className="px-4 py-2 m-0 w-full font-nunito text-xs h-10 p-0 font-normal leading-6 rounded-lg border border-[#e0e0e0] hover:border-[#01959F] hover:border-2"
            onChange={function (e) {
              dispatch(setEmail(e.currentTarget.value));
            }}
          />
          <EmailFieldErrorIndicator {...{ email, emailValid }} />
        </div>
        <Button
          disabled={loading.status || emailValid === false}
          variant="contained"
          onClick={function () {
            if (parseEmail(email).success === false) {
              dispatch(setEmail(email));

              return;
            }

            dispatch(sendEmail(email));
          }}
          className="bg-[#FBC037] rounded-lg normal-case h-10 flex flex-row items-center"
        >
          <Typography className="font-nunito font-bold text-neutral-700 text-base leading-7">
            {`Kirim link`}
          </Typography>
        </Button>
        <div className="w-full flex flex-row gap-3 items-center">
          <Divider className="flex flex-1 bg-[#9E9E9E]" />
          <Typography className="flex flex-none leading-4 text-xs font-normal text-[#9E9E9E]">{`or`}</Typography>
          <Divider className="flex flex-1 bg-[#9E9E9E]" />
        </div>
        <Button
          disabled={loading.status}
          variant="outlined"
          className="rounded-lg normal-case flex flex-row gap-2.5 items-center h-12 border-[#e0e0e0]"
        >
          <KeyIcon className="w-4 aspect-square text-[#111827]" />
          <Typography className="font-nunito font-bold text-[#1D1F20] text-sm leading-6">
            {`Masuk dengan kata sandi`}
          </Typography>
        </Button>
        <Button
          disabled={loading.status}
          variant="outlined"
          className="rounded-lg normal-case gap-2.5 h-12 border-[#e0e0e0]"
        >
          <GoogleIcon className="w-6 aspect-square text-[#1976D2]" />
          <Typography className="font-nunito font-bold text-[#1D1F20] text-sm leading-5">
            {`Masuk dengan Google`}
          </Typography>
        </Button>
      </Card>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Layout prefersDark={false}>
      <Body />
    </Layout>
  );
}
