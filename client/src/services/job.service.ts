import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "../api/instance";

export const getAllJob = createAsyncThunk(
    "jobs/getAllJob",
    async () => {
        const response = await apiInstance.get("jobs")
        return response.data
    }
)