import { createSlice } from "@reduxjs/toolkit";
import { addCertificateToCandidate, getAllCandidateCertificate } from "../../services/certificate.service";

const candidateCertificateReducer = createSlice({
    name: "certificates",
    initialState: {
        certificates: []
    }, reducers: {},
    extraReducers(builder) {
        builder
            .addCase(getAllCandidateCertificate.fulfilled, (state, action) => {
                state.certificates = action.payload
            })
            .addCase(addCertificateToCandidate.fulfilled, (state: any, action) => {
                state.certificates.push(action.payload)
            })
    },
})

export default candidateCertificateReducer.reducer