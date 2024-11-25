import { createSlice } from '@reduxjs/toolkit';
import { addNewCv, deleteCv, getAllCandidateCv } from '../../services/cv.service';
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
            .addCase(deleteCv.fulfilled, (state, action) => {
                state.profileCvs = state.profileCvs.filter((cv: any) => cv.id != action.payload)
            })
    },
})

export default candidateCVReducer.reducer