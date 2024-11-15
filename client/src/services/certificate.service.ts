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

export const getAllCandidateCertificate: any = createAsyncThunk("certificates/getAllCandidateCertificate",
    async () => {
        const response = await apiInstance.get("certificates")
        return response.data
    }
)

export const addCertificateToCandidate: any = createAsyncThunk("certificates/addCertificateToCandidate",
    async (dataCertificate: any) => {
        const response = await apiInstance.post(`certificates`, dataCertificate)
        return response.data
    }
)
