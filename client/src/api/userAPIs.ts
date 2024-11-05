import apiInstance from "./instance"

type User = {
    name: string;
    email: string;
    password: string
}

export const registerApi = async (user: User) => {
    const response = await apiInstance.post("users", user)

    return response.data
}