import {
  type PayloadAction,
  createAsyncThunk,
  createSlice,
} from '@reduxjs/toolkit';

import {
  type LoadingState,
  dequeueLoading,
  enqueueLoading,
} from '../app/store';

const initialState = {
  emailUnregistered: false,
  loading: {
    status: false,
    queue: [],
  } satisfies LoadingState,
};

export type LoginState = typeof initialState;

export const sendEmail = createAsyncThunk('login/post', async function (_) {
  const response = await fetch('/api/login', {
    method: 'POST',
  });

  const result: { emailUnregistered: boolean } = await response.json();

  return result;
});

export const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    setEmailUnregistered: function (state, action: PayloadAction<boolean>) {
      state.emailUnregistered = action.payload;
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

export const { setEmailUnregistered } = loginSlice.actions;

export default loginSlice.reducer;
