import apiInstance from "./instance"

export const getAllProfileCv = async () => {
    const response = await apiInstance.get('profile-cv')
    return response
}