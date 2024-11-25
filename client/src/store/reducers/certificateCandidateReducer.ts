import { createSlice } from "@reduxjs/toolkit";
import { addCertificateToCandidate, getAllCandidateCertificate, updateCertificateToCandidate } from "../../services/certificate.service";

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
            .addCase(updateCertificateToCandidate.fulfilled, (state: any, action) => {
                const index = state.certificates.findIndex((certificate: any) => {
                    return certificate.id === action.payload.id
                })
                if (index !== -1) {
                    state.certificates[index] = action.payload
                }
            })
    },
})

export default candidateCertificateReducer.reducer