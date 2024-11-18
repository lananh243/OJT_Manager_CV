import { createSlice } from "@reduxjs/toolkit";
import { Job } from "../../interface/user/user";
import { getAllJob, getDetailJob } from "../../services/job.service";

const jobState: Job[] = [];

const jobSlice = createSlice({
    name: "job",
    initialState: {
        jobs: jobState,
        jobDetail: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getAllJob.fulfilled, (state, action) => {
            console.log(action);
            
            state.jobs = action.payload;
        })
            .addCase(getDetailJob.fulfilled, (state, action) => {
                state.jobDetail = action.payload
            })

    },
});

export default jobSlice.reducer; 
