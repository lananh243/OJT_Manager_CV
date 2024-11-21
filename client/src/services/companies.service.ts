import { createAsyncThunk } from "@reduxjs/toolkit"
import apiInstance from "../api/instance"

export const getAllCompanies :any = createAsyncThunk(
    "companies/getAllCompanies",
    async () => {
        const response = await apiInstance.get("companies")
        return response.data
    }
)   
export const addDataCompanies:any = createAsyncThunk(
    "companies/addDataCompanies",
    async (newCompany: any) => {
      const response = await apiInstance.post("companies",newCompany );
      return response.data;
    }
  );
// api cap nhat 
export const updateCompany :any =createAsyncThunk(
  "companies/updateCompany",
  async(data:any)=>{
      const response= await apiInstance.put(`companies/${data.id}`,data);
      return response.data
  }
)