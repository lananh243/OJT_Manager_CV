import { ChangeEvent, useCallback, useEffect, useState } from "react";
import { Input, Select } from "antd";

import { useNavigate } from "react-router-dom";
import { User } from "src/interface";
import { searchAndFilterCandidate } from "@/api/candidateApi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Candidate() {
  const [candidate, setCandidate] = useState<User[]>([]);
  const [filterByPosition, setFilterByPosition] = useState("");
  const [filterByExperience, setFilterByExperience] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortUsename, setSortUsename] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(2);
  const [totalRecord, setTotalRecord] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchDataCandidate = useCallback(async () => {
    try {
      const positionFilter = filterByPosition
        ? `&skill=${filterByPosition}`
        : "";
      const experienceFilter = filterByExperience
        ? `&experience=${filterByExperience}`
        : "";

      const response = await searchAndFilterCandidate(
        positionFilter,
        experienceFilter,
        searchTerm,
        sortUsename,
        currentPage,
        pageSize
      );

      if (response.headers["x-total-count"]) {
        const totalRecords = parseInt(response.headers["x-total-count"]);
        setTotalRecord(totalRecords);
        setTotalPages(Math.ceil(totalRecords / pageSize));
      }
      setCandidate(response.data);
    } catch (error) {
      console.log(error);
    }
  }, [
    filterByPosition,
    filterByExperience,
    searchTerm,
    sortUsename,
    currentPage,
    pageSize,
    searchTerm,
  ]);

  useEffect(() => {
    fetchDataCandidate();
  }, [fetchDataCandidate]);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleSearch = () => {
    setSearchTerm(inputValue);
  };

  // Chuyển tới trang tiếp theo
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  // Quay lại trang trước
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  // Chọn vào trang chỉ định
  const handleChangePage = (page: number) => {
    setCurrentPage(page);
  };

  const navigate = useNavigate();
  const handleDetailCandidate = (id: number) => {
    navigate(`/candidate-detail/${id}`);
    window.scrollTo(0, 0);
  };
  return (
    <div>
      <Header />
      <div className="bg-[#fbf7f7] min-h-screen flex flex-col">
        <div className="w-full">
          <img
            src="../src/assets/images/2 - Banner.png"
            className="h-[330px] w-full"
            alt=""
          />
        </div>
        <div className="w-[1270px] m-auto">
          <div className=" mt-[100px]">
            <div className="flex justify-between items-center">
              <div className="flex gap-[24px]">
                <div className="relative w-[338px]">
                  <Input
                    type="text"
                    className="w-full pl-10 pr-20 rounded-md h-[44px]"
                    placeholder="Tên ứng viên"
                    value={inputValue}
                    onChange={handleSearchChange}
                  />
                  <img
                    src="../src/assets/images/Vector.svg"
                    alt="icon"
                    className="absolute top-1/2 left-3 transform -translate-y-1/3 w-[16px] h-[16px]"
                  />

                  <img
                    src="../src/assets/images/straightLine.svg"
                    alt=""
                    className="pl-6 absolute top-[30px]"
                  />
                </div>

                <div className="relative">
                  <Select
                    value={filterByPosition}
                    className="w-[338px] h-[44px] rounded-md bg-[#FFFFFF]"
                    onChange={(value) => setFilterByPosition(value)}
                    options={[
                      {
                        value: "",
                        label: (
                          <div className="flex items-center">
                            <img
                              src="../src/assets/images/briefcase.svg"
                              alt="briefcase icon"
                              className="w-[20px] h-[20px] mr-3"
                            />
                            Vị trí
                          </div>
                        ),
                      },
                      {
                        label: (
                          <div className="flex items-center">
                            <img
                              src="../src/assets/images/briefcase.svg"
                              alt="briefcase icon"
                              className="w-[20px] h-[20px] mr-3"
                            />
                            Project Manager
                          </div>
                        ),
                        value: "Project Manager",
                      },
                      {
                        label: (
                          <div className="flex items-center">
                            <img
                              src="../src/assets/images/briefcase.svg"
                              alt="briefcase icon"
                              className="w-[20px] h-[20px] mr-3"
                            />
                            Full-stack Developer
                          </div>
                        ),
                        value: "Full-stack Developer",
                      },
                      {
                        label: (
                          <div className="flex items-center">
                            <img
                              src="../src/assets/images/briefcase.svg"
                              alt="briefcase icon"
                              className="w-[20px] h-[20px] mr-3"
                            />
                            Tester
                          </div>
                        ),
                        value: "Tester",
                      },
                      {
                        label: (
                          <div className="flex items-center">
                            <img
                              src="../src/assets/images/briefcase.svg"
                              alt="briefcase icon"
                              className="w-[20px] h-[20px] mr-3"
                            />
                            Font-end Developer
                          </div>
                        ),
                        value: "Font-end Developer",
                      },
                    ]}
                  />
                </div>
                <div className="relative">
                  <Select
                    value={filterByExperience}
                    className="w-[338px] h-[44px] rounded-md bg-[#FFFFFF]"
                    onChange={(value) => setFilterByExperience(value)}
                    options={[
                      {
                        value: "",
                        label: (
                          <div className="flex items-center">
                            <img
                              src="../src/assets/images/award.svg"
                              alt="briefcase icon"
                              className="w-[20px] h-[20px] mr-3"
                            />
                            Kinh nghiệm làm việc
                          </div>
                        ),
                      },
                      {
                        label: (
                          <div className="flex items-center">
                            <img
                              src="../src/assets/images/award.svg"
                              alt="briefcase icon"
                              className="w-[20px] h-[20px] mr-3"
                            />
                            4 - 7 năm
                          </div>
                        ),
                        value: "4 - 7 năm",
                      },
                      {
                        label: (
                          <div className="flex items-center">
                            <img
                              src="../src/assets/images/award.svg"
                              alt="briefcase icon"
                              className="w-[20px] h-[20px] mr-3"
                            />
                            3 - 5 năm
                          </div>
                        ),
                        value: "3 - 5 năm",
                      },
                      {
                        label: (
                          <div className="flex items-center">
                            <img
                              src="../src/assets/images/award.svg"
                              alt="briefcase icon"
                              className="w-[20px] h-[20px] mr-3"
                            />
                            2 - 3 năm
                          </div>
                        ),
                        value: "2 - 3 năm",
                      },
                    ]}
                  />
                </div>
              </div>
              <div>
                <button
                  onClick={handleSearch}
                  className="w-[140px] h-[44px] bg-[#AB1F24] text-md rounded-md font-semibold text-white"
                >
                  Tìm kiếm
                </button>
              </div>
            </div>
          </div>
          <div className="mt-[48px] flex justify-between">
            <h1 className="text-2xl font-bold text-[#000000]">
              Tất cả ứng viên
            </h1>
            <div>
              <span className="text-xs font-normal text-[#595959]">
                Sắp xếp theo :
              </span>
              <select
                name=""
                id=""
                onChange={(e) => setSortUsename(e.target.value)}
                value={sortUsename}
                className="w-[100px] h-[20px] text-[#BC2228] text-sm font-semibold"
              >
                <option
                  value="asc"
                  className="text-[#BC2228] text-sm font-semibold"
                >
                  A -&gt; Z
                </option>
                <option
                  value="desc"
                  className="text-[#BC2228] text-sm font-semibold"
                >
                  Z -&gt; A
                </option>
              </select>
            </div>
          </div>
          <hr className="mt-[24px]" />
          <div className="mt-[24px] grid gap-[24px] grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {candidate.map((user: any) => (
              <div
                key={user.id}
                className="w-[300px] h-[250px] bg-[#FFFFFF] rounded-md p-5 shadow-md"
              >
                <div className="flex justify-between">
                  <img
                    src={user.avatar}
                    alt=""
                    onClick={() => handleDetailCandidate(user.id)}
                    className="w-16 h-16 rounded-md"
                  />
                  <button
                    className={`h-[28px] text-sm rounded-3xl ${
                      user.skill === "Full-stack Developer"
                        ? "w-36 bg-[#F0F9FF] text-[#026AA2]"
                        : user.skill === "Project Manager"
                        ? "w-32 bg-[#ECFCF3] text-[#027A48]"
                        : user.skill === "Font-end Developer"
                        ? "w-36 bg-[#FEF3F2] text-[#B42318]"
                        : user.skill === "Tester"
                        ? "w-16 bg-[#FFF6ED] text-[#C4320A]"
                        : "w-32 bg-[#DDDDDD] text-[#676767]"
                    }`}
                  >
                    {user.skill}
                  </button>
                </div>
                <div className="mt-3">
                  <p className="text-[#000000] text-lg font-bold">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-[#676767] text-base font-normal">
                    {user.dateOfBirth
                      ? new Date().getFullYear() -
                        parseInt(user.dateOfBirth.split("/")[2], 10)
                      : "N/A"}
                    {}
                    tuổi
                  </p>
                </div>
                <hr className="mt-4" />
                <div className="mt-4">
                  <div className="flex items-center gap-2">
                    <img
                      src="../src/assets/images/teacher.svg"
                      className="w-[25px] h-[25px]"
                      alt=""
                    />
                    <p className="text-[#2D2C2C] font-semibold text-base">
                      Trình độ:
                    </p>
                    <p className="text-[#676767] text-sm font-normal ml-2">
                      {user.level}
                    </p>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="flex items-center gap-2">
                    <img
                      src="../src/assets/images/archive-book.svg"
                      className="w-[20px] h-[20px]"
                      alt=""
                    />
                    <p className="text-[#2D2C2C] font-semibold text-base">
                      Ngoại ngữ:
                    </p>
                    <p className="text-[#676767] text-sm font-normal ml-2">
                      {user.foreignLanguage}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 float-end flex">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                onClick={() => handleChangePage(index + 1)}
                className={`w-[40px] h-[40px] rounded-full ${
                  index + 1 === currentPage
                    ? "bg-[#F8E9EA] text-[#AB1F24]"
                    : "text-[#919191]"
                }`}
              >
                {index + 1}
              </button>
            ))}
            <div className="flex gap-3 ml-2 mb-[80px]">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="w-[40px] h-[40px] bg-[#F4F4F4] flex justify-center items-center rounded-full"
              >
                <img src="../src/assets/images/arrow-left.svg" alt="" />
              </button>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="w-[40px] h-[40px] bg-[#F4F4F4] flex justify-center items-center rounded-full"
              >
                <img src="../src/assets/images/arrow-right.png" alt="" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
