import { addToApply, getInterviewBookingById } from "@/services/interviewBooking.service";
import { createSlice } from "@reduxjs/toolkit";

const interviewBookingReducer = createSlice({
    name: "interview-booking",
    initialState: {
        interviewBooking: []
    },
    reducers: {},
    extraReducers(builder) {
        builder
            .addCase(getInterviewBookingById.fulfilled, (state, action) => {
                state.interviewBooking = action.payload
            })
            .addCase(addToApply.fulfilled, (state: any, action) => {
                state.interviewBooking.push(action.payload)
            })
    },
})

export default interviewBookingReducer.reducer