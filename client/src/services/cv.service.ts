import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "../api/instance";

export const getAllCandidateCv: any = createAsyncThunk(
    "profile-cv/getAllCandidateCv",
    async () => {
        const response = await apiInstance.get("profile-cv")
        return response.data
    }
)

export const getCandidateCVById: any = createAsyncThunk("profile-cv/getCandidateCVById",
    async (id) => {
        const response = await apiInstance.get(`profile-cv?idUser=${id}`)
        return response.data
    }
)

export const addNewCv: any = createAsyncThunk("profile-cv/addNewCv",
    async (dataCv: any) => {
        const response = await apiInstance.post(`profile-cv`, dataCv)
        return response.data
    }
)

export const deleteCv: any = createAsyncThunk("profile-cv/deleteCv",
    async (id: number) => {
        await apiInstance.delete(`profile-cv/${id}`)
        return id
    }
)