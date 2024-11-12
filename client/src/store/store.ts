import { configureStore } from "@reduxjs/toolkit";
import jobReducer from "./reducers/jobReducer";
import calendarReducer from "./reducers/calendarReducer";
const store = configureStore({
    reducer: {
        job: jobReducer, // fixed syntax here
        calendar:calendarReducer,
    },
});

export default store;
