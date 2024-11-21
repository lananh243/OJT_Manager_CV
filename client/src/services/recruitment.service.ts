import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import apiInstance from "../api/instance";
import useDebounce from "@/hooks/useDebounce";

// API tìm kiếm 
export const searchRecruitment: any = createAsyncThunk(
    "jobs/searchRecruitment",
    async (searchItem: string) => {
        const response = await apiInstance.get(`jobs?title_like=${searchItem}`);
        return response.data
    }
)

// API lay tin tuyen dung
export const getAllRecruiments: any = createAsyncThunk(
    "jobs/getAllRecruiments",
    async () => {
        const response = await apiInstance.get("jobs");
        return response.data
    }
)

// API xóa tin tuyen dung
export const deleteRecruiment: any = createAsyncThunk(
    "jobs/getAllRecruiment",
    async (id: number) => {
       await apiInstance.delete(`jobs/${id}`);
        return id
    }
)

// api cap nhat 
export const updateRecruitment :any =createAsyncThunk(
    "jobs/updateRecruitment",
    async(data:any)=>{
        const response= await apiInstance.put(`jobs/${data.id}`,data);
        return response.data
    }
)