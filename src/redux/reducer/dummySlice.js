import { createSlice } from '@reduxjs/toolkit';
export const dummySlice = createSlice({
    name:'user',
     initialState:{
        data:[]
     },
     reducers:{
        addPost(state,action){
             state.data.push(action.payload);
        }
       
     }


})

export const {addPost} =dummySlice.actions;
export default dummySlice.reducer