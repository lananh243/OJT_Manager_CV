import { createSlice } from "@reduxjs/toolkit";
import { addToJobSaved, deleteJobSaved, getJobSavedById } from "../../services/jobSaved.service";

const jobSavedReducer = createSlice({
    name: "job-saved",
    initialState: {
        jobSaved: []
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getJobSavedById.fulfilled, (state, action) => {
                state.jobSaved = action.payload
            })
            .addCase(addToJobSaved.fulfilled, (state: any, action) => {
                console.log("Action: ", action);

                state.jobSaved.push(action.payload)
            })
            .addCase(deleteJobSaved.fulfilled, (state, action) => {
                state.jobSaved = state.jobSaved.filter((job: any) => job.id != action.payload);

            })

    }

})

export default jobSavedReducer.reducer