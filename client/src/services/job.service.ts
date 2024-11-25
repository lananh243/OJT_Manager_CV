import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "../api/instance";

export const getAllJob: any = createAsyncThunk(
    "jobs/getAllJob",
    async () => {
        const response = await apiInstance.get("jobs")
        return response.data
    }
)
export const getDetailJob: any = createAsyncThunk(
    "jobs/getDetailJob",
    async (id: number) => {
        const response = await apiInstance.get(`jobs/${id}`);
        return response.data
    }
)
export const addDataRecruitment:any = createAsyncThunk(
    "jobs/addDataRecruitment",
    async (newRecruitment: any) => {
      const response = await apiInstance.post("jobs", newRecruitment);
      return response.data;
    }
  );