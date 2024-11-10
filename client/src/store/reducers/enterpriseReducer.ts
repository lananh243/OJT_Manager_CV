import { createSlice } from "@reduxjs/toolkit";
import {
  addEnterprise,
  getEnterprise,
} from "../../services/enterprise.service";

const enterpriseReducer = createSlice({
  name: "enterprise",
  initialState: {
    enterprise: [],
  },
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getEnterprise.fulfilled, (state, action) => {
        state.enterprise = action.payload;
      })
      .addCase(addEnterprise.fulfilled, (state:any, action:any) => {
        state.enterprise.push(action.payload);
      });
  },
});
export default enterpriseReducer.reducer;
