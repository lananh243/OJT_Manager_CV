import { configureStore } from "@reduxjs/toolkit";
import jobReducer from "./reducers/jobReducer";
import calendarReducer from "./reducers/calendarReducer";
import relatedReducer from "./reducers/recruimentReducer";

const store = configureStore({
    reducer: {
        job: jobReducer, // fixed syntax here
        calendar:calendarReducer,
        related: relatedReducer
    },
});

export default store;
