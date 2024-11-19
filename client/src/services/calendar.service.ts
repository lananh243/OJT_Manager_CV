import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "../api/instance";
import axios from "axios";

export const getDataCalendar: any = createAsyncThunk(
  "interview-booking/getDataCalendar",
  async () => {
    const response = await apiInstance.get("interview-booking");
    return response.data;
  }
);

export const addDataCalendar = createAsyncThunk(
  "interview-booking/addDataCalendar",
  async (newCalendar: any) => {
    const response = await apiInstance.post("interview-booking", newCalendar);
    return response.data;
  }
);
export const deleteCalendar: any = createAsyncThunk(
  "interview-booking/deleteCalendar",
  async (id: number) => {
    const response = await apiInstance.delete(`interview-booking/${id}`);
    return response.data;
  }
);
export const updateDataCalendar: any = createAsyncThunk(
  "interview-booking/updateDataCalendar",
  async (newCalendar: any) => {
    const response = await apiInstance.put(
      `interview-booking/${newCalendar.id}`,
      newCalendar
    );
    return response.data;
  }
);
