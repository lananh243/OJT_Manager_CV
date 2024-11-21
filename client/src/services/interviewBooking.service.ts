import apiInstance from "@/api/instance";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getInterviewBookingById: any = createAsyncThunk("interview-booking/getInterviewBookingById",
    async (id: number) => {
        const response = await apiInstance.get(`interview-booking?idUser=${id}`)
        return response.data
    }
)

export const addToApply: any = createAsyncThunk("interview-booking/addtoApply",
    async (data) => {
        const response = await apiInstance.post("interview-booking", data)
        return response.data
    }
)