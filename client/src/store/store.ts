import { configureStore } from "@reduxjs/toolkit";
import jobSlice from "./reducers/jobReducer";
import candidateSlice from "./reducers/candidateReducer";
const store = configureStore({
    reducer: {
        job: jobSlice, // fixed syntax here
        candidate: candidateSlice,
    },
});

export default store;
