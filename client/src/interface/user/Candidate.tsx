export interface Candidate {
  id: number;
  email: string;
  userName: string;
  password: string;
  role: string;
  createAt: string;
  updateAt: string;
  avatar: string;
  status: "active" | "inactive";
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  deleteAt: string;
  dateOfBirth: string;
  gender: string;
  skill: string;
  level: string;
  experience: string;
  foreignLanguage: string;
}
