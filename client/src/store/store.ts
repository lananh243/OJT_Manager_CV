import { configureStore } from "@reduxjs/toolkit";
import jobSlice from "./reducers/jobReducer";
import candidateSlice from "./reducers/candidateReducer";
import relatedReducer from "./reducers/recruimentReducer";
import calendarReducer from "./reducers/calendarReducer";
import jobSavedReducer from "./reducers/jobSavedReducer";
import cvCandidateReducer from "./reducers/cvCandidateReducer";
import candidateCertificateReducer from "./reducers/certificateCandidateReducer";
const store = configureStore({
    reducer: {
        job: jobSlice,
        candidate: candidateSlice,
        jobs: relatedReducer,
        calendar: calendarReducer,
        jobSaved: jobSavedReducer,
        profileCv: cvCandidateReducer,
        certificateCandidate: candidateCertificateReducer,
    },
});

export default store;
