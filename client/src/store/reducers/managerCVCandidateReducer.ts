import { createSlice } from '@reduxjs/toolkit';
import { addNewCv, getAllCandidateCv } from '../../services/candidateCV.service';
const candidateCVReducer = createSlice({
    name: "profile-cv",
    initialState: {
        profileCvs: []
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getAllCandidateCv.fulfilled, (state, action) => {
                state.profileCvs = action.payload
            })
            .addCase(addNewCv.fulfilled, (state: any, action) => {
                state.profileCvs.push(action.payload)
            })
    },
})

export default candidateCVReducer.reducer