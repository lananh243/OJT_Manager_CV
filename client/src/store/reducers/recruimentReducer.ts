import { createSlice } from "@reduxjs/toolkit";
import { deleteRecruiment, getAllRecruiments, searchRecruitment } from "../../services/recruitment.service";
import { Job } from "../../interface/user/user";


const relatedReducer = createSlice({
  name: "jobs",
  initialState: {
    jobsState: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getAllRecruiments.fulfilled, (state, action) => {
        state.jobsState = action.payload;
    })
    .addCase(deleteRecruiment.fulfilled, (state, action) => {
        state.jobsState = state.jobsState.filter((item: Job) => item.id !== action.payload)
        console.log(action.payload);  
    })
    .addCase(searchRecruitment.fulfilled, (state, action) => {
        state.jobsState = action.payload; 
        console.log("Search results:", action.payload);  
    })
    
  },
  
});

export default relatedReducer.reducer;