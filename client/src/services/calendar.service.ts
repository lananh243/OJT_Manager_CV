import { Any } from './../../node_modules/@grpc/grpc-js/src/generated/google/protobuf/Any';
import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "../api/instance";
import axios from 'axios';

export const getDataCalendar: any = createAsyncThunk(
    "calendar/getDataCalendar",
    async () => {
        const response = await apiInstance.get("calendar")
        return response.data
    }
)

export const addDataCalendar = createAsyncThunk(
    "calendar/addDataCalendar",
    async (newCalendar: any) => {
      const response = await apiInstance.post("calendar", newCalendar);
      return response.data;
    }
  );
  export const deleteCalendar: any = createAsyncThunk(
    "calendar/deleteCalendar",
    async (id: number) => {
        const response = await apiInstance.delete(`calendar/${id}`)
        return response.data
    }
);
export const updateDataCalendar:any = createAsyncThunk(
  "calendar/updateDataCalendar",
  async (newCalendar: any) => {
    const response = await apiInstance.put(`calendar/${newCalendar.id}`, newCalendar);
    return response.data;
  }
);
