import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "../api/instance";

export const getJobSavedById: any = createAsyncThunk("job-saved/getJobSavedById",
    async (id: number) => {
        const response = await apiInstance.get(`job-saved?idUser=${id}`)
        return response.data
    }
)

export const addToJobSaved: any = createAsyncThunk("job-saved/addToJobSaved",
    async (data) => {
        const response = await apiInstance.post("job-saved", data)
        return response.data
    }
)

export const deleteJobSaved: any = createAsyncThunk(
    "job-saved/deleteJobSaved",
    async (id: number) => {
        await apiInstance.delete(`job-saved/${id}`);
        return id
    }
);

