export interface Job {
  id: number;
  enterpise: {
    id: number;
    name: string;
    deleteAt: string;
    companySize: string;
    industry: string;
    introduction: string;
    websiteUrl: string;
    facebookUrl: string;
    address: string;
    bannerUrl: string;
    avatarUrl: string;
    zaloUrl: string;
    taxCode: string;
    phone: number;
    email: string;
    businessLicense: string;
    enterpriseAddressId: number;
    status: string;
  };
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
