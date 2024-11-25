import { createSlice } from "@reduxjs/toolkit";
import { deleteRecruiment, getAllRecruiments, searchRecruitment, updateRecruitment } from "../../services/recruitment.service";
import { Job } from "../../interface/user/user";
import { addDataRecruitment } from "@/services/job.service";

const listJob: Job[] = []

const relatedReducer = createSlice({
  name: "jobs",
  initialState: {
    jobsState: listJob,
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
    .addCase(updateRecruitment.fulfilled, (state,action)=>{
      state.jobsState = state.jobsState.map((items:any) => items.id === action.payload.id ? action.payload : items)
       
    })
    .addCase(addDataRecruitment.fulfilled, (state, action) => {
      state.jobsState.push(action.payload);
    })
  },
  
});

export default relatedReducer.reducer;