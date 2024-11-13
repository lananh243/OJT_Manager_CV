import { configureStore } from "@reduxjs/toolkit";
import jobSlice from "./reducers/jobReducer";
import candidateSlice from "./reducers/candidateReducer";
import relatedReducer from "./reducers/recruimentReducer";
import calendarReducer from "./reducers/calendarReducer";
const store = configureStore({
    reducer: {
        job: jobSlice, // fixed syntax here
        candidate: candidateSlice,
        jobs:relatedReducer,
        calendar:calendarReducer,
    },
});

export default store;
