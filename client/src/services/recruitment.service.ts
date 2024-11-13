import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import apiInstance from "../api/instance";

// API tìm kiếm 
export const searchRecruitment: any = createAsyncThunk(
    "related/searchRecruitment",
    async (searchItem: string) => {
        const response = await apiInstance.get(`related?related_like=${searchItem}`);
        return response.data
    }
)

// API lay tin tuyen dung
export const getAllRecruiment: any = createAsyncThunk(
    "related/getAllRecruiment",
    async () => {
        const response = await apiInstance.get("related");
        return response.data
    }
)

// API xóa tin tuyen dung
export const deleteRecruiment: any = createAsyncThunk(
    "related/getAllRecruiment",
    async (id: number) => {
        const response = await apiInstance.delete(`related/${id}`);
        return response.data
    }
)