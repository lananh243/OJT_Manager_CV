import { createSlice } from "@reduxjs/toolkit";
import { addToJobSaved, deleteJobSaved, getJobSavedById } from "../../services/jobSaved.service";

const jobSavedReducer = createSlice({
    name: "jobs-saved",
    initialState: {
        jobsSaved: []
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getJobSavedById.fulfilled, (state, action) => {
                state.jobsSaved = action.payload
            })
            .addCase(addToJobSaved.fulfilled, (state: any, action) => {
                state.jobsSaved.push(action.payload)
            })
            .addCase(deleteJobSaved.fulfilled, (state, action) => {
                state.jobsSaved = state.jobsSaved.filter((job: any) => job.id !== action.payload.id);

            })

    }

})

export default jobSavedReducer.reducer