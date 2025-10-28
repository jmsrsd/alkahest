import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

import loginSlice from '../login/loginSlice';

export const store = configureStore({
  reducer: {
    login: loginSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

export const useAppSelector = useSelector.withTypes<RootState>();

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

export type LoadingState = {
  status: boolean;
  queue: any[];
};

export function enqueueLoading(loading: LoadingState) {
  loading.queue = [...loading.queue, +Date.now()];
  loading.status = loading.queue.length > 0;
}

export function dequeueLoading(loading: LoadingState) {
  loading.queue = loading.queue.slice(1);
  loading.status = loading.queue.length > 0;
}
