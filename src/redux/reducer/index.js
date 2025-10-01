import { configureStore } from '@reduxjs/toolkit';

import addPostReducer from "./dummySlice";

const Mystore = configureStore({
    reducer:{
        dummy: addPostReducer,

    }
})

export default Mystore;