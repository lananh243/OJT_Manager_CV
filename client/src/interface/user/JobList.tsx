// export interface Job {
//     id: number;
//     title: string;
//     positionEmployee: string[];
//     description: string;
//     company: string;
//     location: string;
//     createAt: string;
//     updateAt: string;
//     jobType: string;
//     salaryFrom: number;
//     salaryTo: number;
//     companyUrl: string;
//     status: string;
//     thumbnail: string;
//     applyDateStart: string;
//     applyDateEnd: string;
//     flagImage: string;
//     applyAcount: number;
//     experion: string;
// }

export interface Job {
    id: number;
    enterpiseId: number; // Đúng tên "enterpiseId" thay vì "enterpised"
    title: string;
    positionEmployee: string[];
    description: string;
    address: string;
    gender: string;
    totalCandidate: number;
    type: string; // Đổi từ "jobType" thành "type"
    rank: string;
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
    expireAt: string; // Đổi từ "applyDateEnd" thành "expireAt"
    status: string;
}
