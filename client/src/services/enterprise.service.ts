import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "../api/instance";

export const getEnterprise = createAsyncThunk("enterprise/getEnterprise",
    async () => {
        const response = await apiInstance.get("enterprise")
        return response.data
    }
)

export const addEnterprise = createAsyncThunk("enterprise/addEnterprise",
    async (newData) => {
        const response = await apiInstance.post("enterprise", newData);
        return response.data;
    }
);
