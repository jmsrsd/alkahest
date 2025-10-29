import GoogleIcon from '@mui/icons-material/Google';
import KeyIcon from '@mui/icons-material/Key';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CircularProgress from '@mui/material/CircularProgress';
import Divider from '@mui/material/Divider';
import InputLabel from '@mui/material/InputLabel';
import Typography from '@mui/material/Typography';
import type { ChangeEvent, ChangeEventHandler, MouseEventHandler } from 'react';
import React from 'react';

import illustrationCheckEmail from '../../assets/login/illustration_check_email.png';
import {
  type LoadingState,
  type RootState,
  useAppDispatch,
  useAppSelector,
} from '../app/store';
import Layout from '../common/Layout';
import {
  type LoginState,
  parseEmail,
  sendEmail,
  setEmail,
  setInput,
  setLegacyMode,
  setLinkSent,
  setPasswordObscured,
} from './loginSlice';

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

function UseSendingLinkButton(props: {
  loading: LoadingState;
  onClick: MouseEventHandler<HTMLButtonElement>;
}) {
  const { loading, onClick } = props;

  return (
    <Button
      disabled={loading.status}
      variant="outlined"
      className="rounded-lg normal-case flex flex-row gap-2.5 items-center h-12 border-[#e0e0e0]"
      onClick={onClick}
    >
      <MailOutlineRoundedIcon className="w-4 aspect-square text-[#111827]" />
      <Typography className="font-nunito font-bold text-[#1D1F20] text-sm leading-6">
        {`Kirim link login melalui email`}
      </Typography>
    </Button>
  );
}

function UseLegacyModeButton(props: {
  loading: LoadingState;
  onClick: MouseEventHandler<HTMLButtonElement>;
}) {
  const { loading, onClick } = props;

  return (
    <Button
      disabled={loading.status}
      variant="outlined"
      className="rounded-lg normal-case flex flex-row gap-2.5 items-center h-12 border-[#e0e0e0]"
      onClick={onClick}
    >
      <KeyIcon className="w-4 aspect-square text-[#111827]" />
      <Typography className="font-nunito font-bold text-[#1D1F20] text-sm leading-6">
        {`Masuk dengan kata sandi`}
      </Typography>
    </Button>
  );
}

function PasswordField(props: {
  input: string;
  loading: LoadingState;
  onChange: ChangeEventHandler<HTMLInputElement>;
  obscured: boolean;
  onObscuredToggleButtonClick: MouseEventHandler<SVGSVGElement>;
}) {
  const { input, loading, onChange, obscured, onObscuredToggleButtonClick } =
    props;

  return (
    <div className="flex flex-col w-full gap-2">
      <InputLabel
        className="text-xs leading-5 font-nunito"
        htmlFor="login_password"
      >{`Kata sandi`}</InputLabel>
      <div className="flex flex-row justify-center gap-2 items-center flex-1 px-4 py-2 m-0 w-full font-nunito text-xs h-10 max-h-10 p-0 font-normal leading-6 rounded-lg border border-[#e0e0e0] hover:border-[#01959F] hover:border-2">
        <input
          disabled={loading.status}
          autoFocus
          required
          id="login_password"
          name="login_password"
          type={obscured ? `password` : `text`}
          className="w-full h-6 p-0 focus:outline-none"
          onChange={onChange}
          value={input}
        />
        {obscured ? (
          <VisibilityOffOutlinedIcon
            className="flex flex-none cursor-pointer"
            onClick={onObscuredToggleButtonClick}
          />
        ) : (
          <VisibilityOutlinedIcon
            className="flex flex-none cursor-pointer"
            onClick={onObscuredToggleButtonClick}
          />
        )}
      </div>
    </div>
  );
}

function LoginForm(props: {
  input: string;
  email: string;
  emailUnregistered: boolean;
  emailValid: boolean;
  legacyMode: boolean;
  loading: LoadingState;
  onEmailFieldChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onLoginButtonClick: MouseEventHandler<HTMLButtonElement>;
  onUseLegacyModeButton: MouseEventHandler<HTMLButtonElement>;
  onUseSendingLinkButton: MouseEventHandler<HTMLButtonElement>;
  passwordObscured: boolean;
  onPasswordObscuredToggleButtonClick: MouseEventHandler<SVGSVGElement>;
  onPasswordFieldChange: ChangeEventHandler<HTMLInputElement>;
}) {
  const {
    input,
    email,
    emailUnregistered,
    emailValid,
    legacyMode,
    loading,
    onEmailFieldChange,
    onLoginButtonClick,
    onUseLegacyModeButton,
    onUseSendingLinkButton,
    passwordObscured,
    onPasswordObscuredToggleButtonClick,
    onPasswordFieldChange,
  } = props;

  return (
    <>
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
          onChange={onEmailFieldChange}
        />
        <EmailFieldErrorIndicator {...{ email, emailValid }} />
      </div>
      {legacyMode && (
        <PasswordField
          input={input}
          obscured={passwordObscured}
          loading={loading}
          onChange={onPasswordFieldChange}
          onObscuredToggleButtonClick={onPasswordObscuredToggleButtonClick}
        />
      )}
      <Button
        disabled={loading.status || emailValid === false}
        variant="contained"
        onClick={onLoginButtonClick}
        className="bg-[#FBC037] rounded-lg normal-case h-10 flex flex-row items-center justify-center"
      >
        {loading.status ? (
          <CircularProgress size="14px" />
        ) : (
          <Typography className="font-nunito font-bold text-neutral-700 text-base leading-7">
            {legacyMode ? `Masuk` : `Kirim link`}
          </Typography>
        )}
      </Button>
      <div className="w-full flex flex-row gap-3 items-center">
        <Divider className="flex flex-1 bg-[#9E9E9E]" />
        <Typography className="flex flex-none leading-4 text-xs font-normal text-[#9E9E9E]">{`or`}</Typography>
        <Divider className="flex flex-1 bg-[#9E9E9E]" />
      </div>
      {legacyMode ? (
        <UseSendingLinkButton
          loading={loading}
          onClick={onUseSendingLinkButton}
        />
      ) : (
        <UseLegacyModeButton
          loading={loading}
          onClick={onUseLegacyModeButton}
        />
      )}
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
    </>
  );
}

function LinkSentInfo(props: { email: string }) {
  const { email } = props;

  return (
    <div className="flex flex-col items-center gap-2 font-nunito">
      <Typography className="font-bold text-2xl leading-9 text-center">{`Periksa Email Anda`}</Typography>
      <span className="text-center">
        <Typography className="inline text-xs leading-5 font-normal">{`Kami sudah mengirimkan link login ke `}</Typography>
        <Typography className="inline text-xs leading-5 font-bold">
          {`${email} `}
        </Typography>
        <Typography className="inline text-xs leading-5 font-normal">{`yang berlaku dalam `}</Typography>
        <Typography className="inline text-xs leading-5 font-bold">{`30 menit`}</Typography>
      </span>
      <div className="flex flex-row justify-center">
        <img src={illustrationCheckEmail.src} className="w-45 aspect-square" />
      </div>
    </div>
  );
}

function Body() {
  const {
    role,
    input,
    legacyMode,
    linkSent,
    emailUnregistered,
    loading,
    email,
    emailValid,
    passwordObscured,
  }: LoginState = useAppSelector(function (state: RootState) {
    return state.login;
  });

  const dispatch = useAppDispatch();

  React.useEffect(
    function () {
      (async function () {
        if (linkSent) {
          await new Promise((resolve) => setTimeout(resolve, 2000));
        }

        if (!!role) {
          if (role === 'admin') {
            window.location.href = '/admin';
          } else if (role === 'applicant') {
            window.location.href = '/resume';
          } else {
            dispatch(dispatch(setLinkSent(false)));
          }
        }
      })();
    },
    [role, linkSent],
  );

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-neutral-50">
      <Card
        sx={{
          width: 'var(--container-lg)',
        }}
        className="flex flex-col p-10 gap-4 bg-white"
      >
        {linkSent ? (
          <LinkSentInfo email={email} />
        ) : (
          <LoginForm
            input={input}
            onPasswordFieldChange={function (e) {
              dispatch(setInput(e.currentTarget.value));
            }}
            onPasswordObscuredToggleButtonClick={function () {
              dispatch(setPasswordObscured(!passwordObscured));
            }}
            passwordObscured={passwordObscured}
            email={email}
            emailUnregistered={emailUnregistered}
            emailValid={emailValid}
            legacyMode={legacyMode}
            loading={loading}
            onUseSendingLinkButton={function () {
              dispatch(setLegacyMode(false));
              dispatch(setEmail(email));
            }}
            onUseLegacyModeButton={function () {
              dispatch(setLegacyMode(true));
              dispatch(setPasswordObscured(true));
              dispatch(setInput(''));
            }}
            onEmailFieldChange={function (e) {
              dispatch(setEmail(e.currentTarget.value));
            }}
            onLoginButtonClick={function () {
              if (parseEmail(email).success === false) {
                dispatch(setEmail(email));

                return;
              }

              dispatch(
                sendEmail(
                  legacyMode ? { email: [email, input] } : { link: email },
                ),
              );
            }}
          />
        )}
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
