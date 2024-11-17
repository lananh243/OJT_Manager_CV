import { configureStore } from "@reduxjs/toolkit";
import jobSlice from "./reducers/jobReducer";
import candidateSlice from "./reducers/candidateReducer";
import relatedReducer from "./reducers/recruimentReducer";
import calendarReducer from "./reducers/calendarReducer";
import jobSavedReducer from "./reducers/jobSavedReducer";
import companiesReducer from "./reducers/companiesReducer";
const store = configureStore({
    reducer: {
        job: jobSlice,
        candidate: candidateSlice,
        jobs: relatedReducer,
        calendar: calendarReducer,
        jobSaved: jobSavedReducer,
        companies:companiesReducer,
    },
});

export default store;
