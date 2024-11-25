import apiInstance from "./instance"

export const getAllCvLanguage = async () => {
    const response = await apiInstance.get(`cv-languages?&status=true`)
    return response
}