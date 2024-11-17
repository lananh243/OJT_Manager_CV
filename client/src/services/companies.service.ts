import { createAsyncThunk } from "@reduxjs/toolkit"
import apiInstance from "../api/instance"

export const getAllCompanies: any = createAsyncThunk(
    "companies/getAllCompanies",
    async () => {
        const response = await apiInstance.get("companies")
        return response.data
    }
)   