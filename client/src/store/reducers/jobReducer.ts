import { createSlice } from "@reduxjs/toolkit";
import { Job } from "../../interface/user/user";
import { getAllJob } from "../../services/job.service";

const jobState: Job[] = [];

const jobReducer = createSlice({
    name: "job",
    initialState: {
        jobs: jobState
    },
    reducers: {},
    extraReducers(builder) {
        builder
            .addCase(getAllJob.fulfilled, (state, action) => {
                state.jobs = action.payload
            })
    },
})

export default jobReducer.reducer