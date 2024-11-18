export interface User {
    id: number,
    firstName: string,
    lastName: string,
    email: string,
    userName: string,
    gender: string,
    status: 'active' | 'inactive';
    createAt: string,
    updateAt: string,
    password: string,
    avatar: string
    address: string,
    emailVerified: 0,
    phone: string,
    role: "",
    enterprice?: {
        businessLicense: string
        companySize: number
        industry: string
        introduction: string
        websiteUrl: string
        status: string
    }
    deletedAt: string,
    permissionList: [],
    position: string,
    age: number,
    level: string,
    foreignLanguage: string,
    experience: string,
    idCertificate: number
}

export interface Job {
    id: number;
    title: string;
    positionEmployee: string[];
    description: string;
    company: string;
    location: string;
    createAt: string;
    updateAt: string;
    jobType: string;
    salaryFrom: number;
    salaryTo: number;
    companyUrl: string;
    status: string;
    thumbnail: string;
    applyDateStart: string;
    applyDateEnd: string;
    flagImage: string;
    applyAcount: number;
    experion: string;
    idCertificate: number
}

export interface UserCertificate {
    id: number,
    receivedDate: number,
    expirationDate: number,
    certificateValue: string
}