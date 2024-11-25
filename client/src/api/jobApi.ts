import apiInstance from "./instance";

export const searchAndFilterJob = async (
    position: string,
    experience: string,
    searchTerm: string,
    sort: string,
    currentPage: number,
    pageSize: number
) => {
    const response = await apiInstance.get(
        `jobs?${position}${experience}&positionEmployee_like=${searchTerm}&status=approved&_sort=updateAt&_order=${sort}&_page=${currentPage}&_limit=${pageSize}`
    );
    return response;
}

export const functionOfJob = async (
    position: string,
    experience: string,
    searchTerm: string,
    sort: string,

) => {
    const response = await apiInstance.get(
        `jobs?${position}${experience}&positionEmployee_like=${searchTerm}&status=approved&_sort=updateAt&_order=${sort}`
    );
    return response;
}


export const filterAndPaginationJob = async (
    currentPage: number,
    pageSize: number,
    position: string,
) => {
    const response = await apiInstance.get(
        `jobs?_page=${currentPage}&_limit=${pageSize}${position}&status=approved`
    )
    return response
}

export const filterJobsByEnterprise = async (enterpriseId: number) => {
    const response = await apiInstance.get(
        `jobs?enterprise.id=${enterpriseId}`
    );
    return response;
};


