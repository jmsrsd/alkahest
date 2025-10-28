import GlobalStyles from '@mui/material/GlobalStyles';
import Paper from '@mui/material/Paper';
import {
  StyledEngineProvider,
  ThemeProvider,
  createTheme,
} from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import React from 'react';
import { Provider } from 'react-redux';

import '../../styles/global.css';
import { store } from '../app/store';
import './font.roboto';

export type LayoutProps = { prefersDark?: boolean; children?: React.ReactNode };

function useThemeMemo(props: { prefersDark: boolean }) {
  const { prefersDark } = props;

  return React.useMemo(() => {
    const fontFamily = [
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(',');

    return createTheme({
      palette: {
        mode: prefersDark ? 'dark' : 'light',
      },
      typography: {
        fontFamily,
      },
    });
  }, [prefersDark]);
}

function useTheme(props: { prefersDark?: boolean }) {
  const prefersDark =
    props?.prefersDark ?? useMediaQuery('(prefers-color-scheme: dark)');

  const theme = useThemeMemo({ prefersDark });

  return { theme, prefersDark };
}

export default function Layout(props: LayoutProps) {
  const { prefersDark, children } = props;
  const { theme } = useTheme({ prefersDark });

  return (
    <React.StrictMode>
      <Provider store={store}>
        <StyledEngineProvider injectFirst={true} enableCssLayer={true}>
          <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <ThemeProvider theme={theme}>
              <Paper className="rounded-none min-h-screen">{children}</Paper>
            </ThemeProvider>
          </LocalizationProvider>
        </StyledEngineProvider>
      </Provider>
    </React.StrictMode>
  );
}
