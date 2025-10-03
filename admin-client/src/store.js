import { configureStore } from '@reduxjs/toolkit';
import adminAuthReducer from './slices/adminAuthSlice';

const store = configureStore({
  reducer: {
    adminAuth: adminAuthReducer,
    // Add other reducers here if you have them
  },
});

export default store;
