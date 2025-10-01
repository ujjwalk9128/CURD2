// src/redux/reducer/index.js
import { configureStore } from '@reduxjs/toolkit';
import addPostReducer from './dummySlice';

const MyStore = configureStore({
  reducer: {
    dummy: addPostReducer, // ✅ must match what you use in useSelector
  },
});

export default MyStore;
