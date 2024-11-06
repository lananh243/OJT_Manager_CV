export interface User {
    id: number,
    firstName: string,
    lastName: string,
    email: string,
    userName: string,
    status: 'active',
    createAt: string,
    updateAt: string
    password: string,
    avatar: string
    address: string,
    emailVerified: 0,
    phone: string,
    role: "admin",
    deletedAt: string,
    permissionList: []

}