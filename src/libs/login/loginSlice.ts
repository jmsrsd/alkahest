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
  emailUnregistered: false,
  email: '',
  emailValid: true,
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
  async function (email: string) {
    if (parseEmail(email).success === false) {
      return { emailUnregistered: true };
    }

    const response = await fetch('/api/login', {
      method: 'POST',
    });

    const result: { emailUnregistered: boolean } = await response.json();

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
  },
  extraReducers: function (builder) {
    builder.addCase(sendEmail.pending, function (state, action) {
      enqueueLoading(state.loading);

      state.emailUnregistered = false;
    });

    builder.addCase(sendEmail.fulfilled, function (state, action) {
      state.emailUnregistered = action.payload.emailUnregistered;
    });

    builder.addMatcher(sendEmail.settled, function (state, action) {
      dequeueLoading(state.loading);
    });
  },
});

export const { setEmailUnregistered, setEmail } = loginSlice.actions;

export default loginSlice.reducer;
