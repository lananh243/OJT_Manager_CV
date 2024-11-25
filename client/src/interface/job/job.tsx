export interface Job {
  id: number;
  companyId:number,
  enterpise: Object;
  title: string;
  positionEmployee: string[];
  description: string;
  address: string;
  gender: string;
  type: string;
  currency:string;
  rank: string;
  numberPeople:number,
  salaryFrom: number;
  salaryTo: number;
  companyUrl: string;
  thumbnail: string;
  flagImage: string;
  experion: string;
  profession: string;
  workingTime: string;
  requirement: string;
  interest: string;
  createAt: string;
  updateAt: string;
  expireAt: string;
  status: string;
}
