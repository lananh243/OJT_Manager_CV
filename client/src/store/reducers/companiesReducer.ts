import { createSlice } from "@reduxjs/toolkit";
import { addDataCompanies, getAllCompanies, updateCompany } from "../../services/companies.service";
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
        .addCase(updateCompany.fulfilled, (state,action)=>{
            state.companies = state.companies.map((items:any) => items.id === action.payload.id ? action.payload : items)
             
          })
    },
  
});

export default companiesSlice.reducer;