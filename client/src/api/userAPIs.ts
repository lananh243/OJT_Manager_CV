import { User } from "../interface/user/user";
import apiInstance from "./instance";

export const registerApi = async (user: User) => {
  const response = await apiInstance.post("users", user);

  return response.data;
};

