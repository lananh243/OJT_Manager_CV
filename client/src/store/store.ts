import { configureStore } from "@reduxjs/toolkit";
import jobSlice from "./reducers/jobReducer";
import candidateSlice from "./reducers/candidateReducer";
import relatedReducer from "./reducers/recruimentReducer";
import calendarReducer from "./reducers/calendarReducer";
import jobSavedReducer from "./reducers/jobSavedReducer";
import cvCandidateReducer from "./reducers/cvCandidateReducer";
import candidateCertificateReducer from "./reducers/certificateCandidateReducer";
import companiesReducer from "./reducers/companiesReducer";
import enterpriseReducer from "./reducers/enterpriseReducer";
import interviewBookingReducer from "./reducers/interviewBookingReducer";
const store = configureStore({
    reducer: {
        job: jobSlice,
        candidate: candidateSlice,
        jobs: relatedReducer,
        calendar: calendarReducer,
        jobSaved: jobSavedReducer,
        profileCv: cvCandidateReducer,
        certificateCandidate: candidateCertificateReducer,
        companies: companiesReducer,
        enterprised: enterpriseReducer,
        interviewBooking: interviewBookingReducer,
    },
});

export default store;
