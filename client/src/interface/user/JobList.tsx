export interface Job {
    id: number;
    companyId:number,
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
}