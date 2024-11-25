import apiInstance from "./instance"

export const getAllCertificate = async () => {
    const response = await apiInstance.get("certificates")
    return response
}