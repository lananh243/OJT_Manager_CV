import { createSlice } from "@reduxjs/toolkit";
import {addDataCalendar, deleteCalendar, getDataCalendar, updateDataCalendar} from "../../services/calendar.service"
import { Calendar } from "../../interface/user/Calendar";

const calendarState: Calendar[] = [];

const calendarSlice = createSlice({
    name: "calendar",
    initialState: {
        calendar: calendarState,
        calendarDetail: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getDataCalendar.fulfilled, (state, action) => {
            state.calendar = action.payload;
        })
        .addCase(addDataCalendar.fulfilled, (state, action) => {
            state.calendar.push(action.payload);
        })
        .addCase(updateDataCalendar.fulfilled, (state,action)=>{
          state.calendar = state.calendar.map((items) => items.id === action.payload.id ? action.payload : items)
           
        })
        .addCase(deleteCalendar.fulfilled, (state, action) => {
            state.calendar = state.calendar.filter((item: Calendar) => item.id !== action.payload)
            console.log(action.payload);  
        })

    },
});


export default calendarSlice.reducer; 
