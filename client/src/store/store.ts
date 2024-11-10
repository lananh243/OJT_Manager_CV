import { configureStore } from "@reduxjs/toolkit";
import jobReducer from "./reducers/jobReducer";

const store = configureStore({
    reducer: {
        job: jobReducer, // fixed syntax here
    },
});

export default store;
