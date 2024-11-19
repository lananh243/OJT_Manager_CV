import { configureStore } from "@reduxjs/toolkit";
import jobSlice from "./reducers/jobReducer";
import candidateSlice from "./reducers/candidateReducer";
import relatedReducer from "./reducers/recruimentReducer";
import calendarReducer from "./reducers/calendarReducer";
import jobSavedReducer from "./reducers/jobSavedReducer";
import managerCVCandidateReducer from "./reducers/managerCVCandidateReducer";
import candidateCertificateReducer from "./reducers/certificateCandidateReducer";
import companiesReducer from "./reducers/companiesReducer";
import enterpriseReducer from "./reducers/enterpriseReducer";
const store = configureStore({
    reducer: {
        job: jobSlice,
        candidate: candidateSlice,
        jobs: relatedReducer,
        calendar: calendarReducer,
        jobSaved: jobSavedReducer,
        profileCv: managerCVCandidateReducer,
        certificateCandidate: candidateCertificateReducer,
        companies:companiesReducer,
        enterprised:enterpriseReducer,
    },
});

export default store;
