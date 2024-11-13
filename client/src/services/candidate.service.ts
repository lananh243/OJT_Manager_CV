import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "../api/instance";

export const getAllCandidate: any = createAsyncThunk(
    "users/getAllCandidate",
    async () => {
        const response = await apiInstance.get("users")
        return response.data
    }
)

export const getDetailCandidate: any = createAsyncThunk(
    "users/getDetailCandidate",
    async (id: number) => {
        const response = await apiInstance.get(`users/${id}`)
        return response.data
    }
)