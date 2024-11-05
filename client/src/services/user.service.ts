import { createAsyncThunk } from "@reduxjs/toolkit";
import { User } from "../interface/user/user";
import apiInstance from "../api/instance";

export const updateUser = createAsyncThunk(
    "users/updateUser",
    async (data: User) => {
        const response = await apiInstance.put(`users/${data.id}`, data);
        return response.data
    }
)
