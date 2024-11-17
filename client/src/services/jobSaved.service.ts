import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "../api/instance";

export const getJobSavedById: any = createAsyncThunk("jobs-saved/getJobSavedById",
    async (id) => {
        const response = await apiInstance.get(`jobs-saved?idUser=${id}`)
        return response.data
    }
)

export const addToJobSaved: any = createAsyncThunk("jobs-saved/addToJobSaved",
    async (data) => {
        const response = await apiInstance.post("jobs-saved", data)
        return response.data
    }
)

export const deleteJobSaved: any = createAsyncThunk(
    "jobs-saved/deleteJobSaved",
    async (id: number) => {
        const response = await apiInstance.delete(`jobs-saved/${id}`);
        return response.data
    }
);

