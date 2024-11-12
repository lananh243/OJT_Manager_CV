import { createSlice } from "@reduxjs/toolkit";
import { User } from "../../interface/user/user";
import { getAllCandidate, getDetailCandidate } from "../../services/candidate.service";

const candidateState: User[] = [];

const candidateSlice = createSlice({
    name: "user",
    initialState: {
        users: candidateState,
        candidateDetail: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getAllCandidate.fulfilled, (state, action) => {
                state.users = action.payload
            })
            .addCase(getDetailCandidate.fulfilled, (state, action) => {
                state.candidateDetail = action.payload
            })
    },
})

export default candidateSlice.reducer