import { createSlice } from "@reduxjs/toolkit";
import { addDataCompanies, getAllCompanies } from "../../services/companies.service";
import { Company } from "../../interface/company/Conpany";

const companiesState: Company[] = [];

const companiesSlice = createSlice({
    name: "calendar",
    initialState: {
        companies: companiesState,
        calendarDetail: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getAllCompanies.fulfilled, (state, action) => {
            state.companies = action.payload;
        })
        .addCase(addDataCompanies.fulfilled, (state, action) => {
            state.companies.push(action.payload);
          })
    },
  
});

export default companiesSlice.reducer;