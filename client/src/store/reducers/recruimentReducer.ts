import { createSlice } from "@reduxjs/toolkit";
import { deleteRecruiment, getAllRecruiment, searchRecruitment } from "../../services/recruitment.service";
import { Job } from "../../interface/user/user";


const relatedReducer = createSlice({
  name: "related",
  initialState: {
    relatedState: [],
  },
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getAllRecruiment.fulfilled, (state, action) => {
        state.relatedState = action.payload;
      })
      .addCase(deleteRecruiment.fulfilled, (state, action) => {
        state.relatedState = state.relatedState.filter((item: Job) => item.id !== action.payload)
        console.log(action.payload);  
    })
    .addCase(searchRecruitment.fulfilled, (state, action) => {
        state.relatedState = action.payload; 
        console.log("Search results:", action.payload);  
    })
    
  },
  
});

export default relatedReducer.reducer;