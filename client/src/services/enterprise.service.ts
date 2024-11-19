import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "../api/instance";

export const getEnterprise:any = createAsyncThunk("enterprises/getEnterprise",
    async () => {
        const response = await apiInstance.get("enterprises")
        return response.data
    }
)

export const addEnterprise:any = createAsyncThunk("enterprises/addEnterprise",
    async (newData) => {
        const response = await apiInstance.post("enterprises", newData);
        return response.data;
    }
);
