import apiInstance from "./instance";

export const searchAndFilterCandidate = async (
  position: string,
  experience: string,
  searchTerm: string,
  sort: string,
  currentPage: number,
  pageSize: number
) => {
  const response = await apiInstance.get(
    `users?${position}${experience}&lastName_like=${searchTerm}&_sort=age&_order=${sort}&_page=${currentPage}&_limit=${pageSize}`
  );
  return response;
};
