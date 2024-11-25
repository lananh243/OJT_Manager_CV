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
    `users?${position}${experience}&lastName_like=${searchTerm}&_sort=lastName&_order=${sort}&_page=${currentPage}&_limit=${pageSize}`
  );
  return response;
};


export const filterCandidateByExperience = async () => {
  try {
    const response = await apiInstance.get("users");
    const users = response.data;

    // Lọc các user có kinh nghiệm từ 5 năm trở lên
    const filteredUsers = users.filter((user: any) => {
      const experience = user.experience;

      // Tách số năm từ chuỗi kinh nghiệm
      const years = experience.match(/\d+/g)?.map(Number);
      if (years) {
        const maxYears = Math.max(...years);
        return maxYears >= 5; // Chỉ giữ lại user có kinh nghiệm >= 5 năm
      }

      return false;
    });

    return filteredUsers;
  } catch (error) {
    console.log(error);

  }
};
