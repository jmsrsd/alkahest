import {
  type PayloadAction,
  createAsyncThunk,
  createSlice,
} from '@reduxjs/toolkit';
import * as v from 'valibot';

import {
  type LoadingState,
  dequeueLoading,
  enqueueLoading,
} from '../app/store';

const initialState = {
  role: '',
  input: '',
  passwordObscured: true,
  linkSent: false,
  emailUnregistered: false,
  email: '',
  emailValid: true,
  legacyMode: false,
  loading: {
    status: false,
    queue: [],
  } satisfies LoadingState,
};

export type LoginState = typeof initialState;

export function parseEmail(email: string) {
  return v.safeParse(v.pipe(v.string(), v.email()), email);
}

export const sendEmail = createAsyncThunk(
  'login/post',
  async function (payload: { link?: string; email?: string[] }) {
    const linkedEmail = payload.link;
    const legacyEmail = !payload.email
      ? undefined
      : payload.email.length < 1
        ? undefined
        : payload.email[0];
    const email = `${linkedEmail ?? legacyEmail}`;
    const input = !payload.email ? '' : payload.email.length < 2 ? '' : payload.email[1]

    if (parseEmail(email).success === false) {
      return { emailUnregistered: true };
    }

    const response = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({
        link: linkedEmail,
        email: [legacyEmail, input],
      }),
    });

    const result: {
      linkSent?: boolean;
      role?: string;
      invalidCredentials?: boolean;
      invalidRequest?: boolean;
      emailUnregistered?: boolean;
    } = await response.json();

    return result;
  },
);

export const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    setEmailUnregistered: function (state, action: PayloadAction<boolean>) {
      state.emailUnregistered = action.payload;
    },
    setEmail: function (state, action: PayloadAction<string>) {
      state.email = action.payload;
      state.emailValid = parseEmail(state.email).success;
    },
    setLegacyMode: function (state, action: PayloadAction<boolean>) {
      state.legacyMode = action.payload;
    },
    setPasswordObscured: function (state, action: PayloadAction<boolean>) {
      state.passwordObscured = action.payload;
    },
    setInput: function (state, action: PayloadAction<string>) {
      state.input = action.payload;
    },
    setLinkSent: function(state, action: PayloadAction<boolean>) {
      state.linkSent = action.payload
    }
  },
  extraReducers: function (builder) {
    builder.addCase(sendEmail.pending, function (state, action) {
      enqueueLoading(state.loading);

      state.emailUnregistered = false;
    });

    builder.addCase(sendEmail.fulfilled, function (state, action) {
      state.emailUnregistered = !!action.payload.emailUnregistered;
      state.linkSent = !!action.payload.linkSent;
      state.role = action.payload.role ?? '';
    });

    builder.addMatcher(sendEmail.settled, function (state, action) {
      dequeueLoading(state.loading);
    });
  },
});

export const {
  setEmailUnregistered,
  setEmail,
  setLegacyMode,
  setPasswordObscured,
  setInput,
  setLinkSent,
} = loginSlice.actions;

export default loginSlice.reducer;
