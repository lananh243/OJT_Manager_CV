import { ChangeEvent, useCallback, useEffect, useState } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { User } from "../../interface/user/user";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { searchAndFilterCandidate } from "../../api/candidateApi";
import { Input } from "antd";

export default function Candidate() {
  const [candidate, setCandidate] = useState<User[]>([]);
  const [filterByPosition, setFilterByPosition] = useState("");
  const [filterByExperience, setFilterByExperience] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortAge, setSortAge] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(2);
  const [totalRecord, setTotalRecord] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchDataCandidate = useCallback(async () => {
    try {
      const positionFilter = filterByPosition
        ? `&position=${filterByPosition}`
        : "";
      const experienceFilter = filterByExperience
        ? `&experience=${filterByExperience}`
        : "";

      const response = await searchAndFilterCandidate(
        positionFilter,
        experienceFilter,
        searchTerm,
        sortAge,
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
    sortAge,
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
                    className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[16px] h-[16px]"
                  />

                  <img
                    src="../src/assets/images/straightLine.svg"
                    alt=""
                    className="pl-6 absolute top-[30px]"
                  />
                </div>

                <div className="relative w-[338px]">
                  <img
                    src="../src/assets/images/briefcase.svg"
                    alt="briefcase icon"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
                  />
                  <select
                    name=""
                    id=""
                    className="w-full h-[44px] border-[#DDDDDD] border-2 pl-10 rounded-md bg-[#FFFFFF]"
                    onChange={(e) => setFilterByPosition(e.target.value)}
                    value={filterByPosition}
                  >
                    <option value="">Vị trí</option>
                    <option value="Project Manager">Project Manager</option>
                    <option value="Full-stack Developer">
                      Full-stack Developer
                    </option>
                    <option value="Tester">Tester</option>
                    <option value="Font-end Developer">
                      Font-end Developer
                    </option>
                  </select>
                </div>
                <div className="relative w-[338px]">
                  <img
                    src="../src/assets/images/award.svg"
                    alt="briefcase icon"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
                  />
                  <select
                    name=""
                    id=""
                    className="w-full h-[44px] border-[#DDDDDD] border-2 pl-10 rounded-md bg-[#FFFFFF]"
                    onChange={(e) => setFilterByExperience(e.target.value)}
                    value={filterByExperience}
                  >
                    <option value="">Kinh nghiệm làm việc</option>
                    <option value="2-3 năm">2-3 năm</option>
                    <option value="3-5 năm">3-5 năm</option>
                    <option value="4 năm">4 năm</option>
                    <option value="2 năm">2 năm</option>
                  </select>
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
                onChange={(e) => setSortAge(e.target.value)}
                value={sortAge}
                className="w-[100px] h-[20px] text-[#BC2228] text-sm font-semibold"
              >
                <option value="asc">Bé -&gt; lớn</option>
                <option value="desc">Lớn -&gt; bé</option>
              </select>
            </div>
          </div>
          <hr className="mt-[24px]" />
          <div className="mt-[24px] grid gap-[24px] grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {candidate.map((user) => (
              <div
                key={`first-${user.id}`}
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
                      user.position === "Full-stack Developer"
                        ? "w-36 bg-[#F0F9FF] text-[#026AA2]"
                        : user.position === "Project Manager"
                        ? "w-32 bg-[#ECFCF3] text-[#027A48]"
                        : user.position === "Font-end Developer"
                        ? "w-36 bg-[#FEF3F2] text-[#B42318]"
                        : user.position === "Tester"
                        ? "w-16 bg-[#FFF6ED] text-[#C4320A]"
                        : "w-32 bg-[#DDDDDD] text-[#676767]"
                    }`}
                  >
                    {user.position}
                  </button>
                </div>
                <div className="mt-3">
                  <p className="text-[#000000] text-lg font-bold">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-[#676767] text-base font-normal">
                    {user.age} tuổi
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

            {/* lần thứ 2 */}
            {candidate.map((user) => (
              <div
                key={`second-${user.id}`}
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
                      user.position === "Full-stack Developer"
                        ? "w-36 bg-[#F0F9FF] text-[#026AA2]"
                        : user.position === "Project Manager"
                        ? "w-32 bg-[#ECFCF3] text-[#027A48]"
                        : user.position === "Font-end Developer"
                        ? "w-36 bg-[#FEF3F2] text-[#B42318]"
                        : user.position === "Tester"
                        ? "w-16 bg-[#FFF6ED] text-[#C4320A]"
                        : "w-32 bg-[#DDDDDD] text-[#676767]"
                    }`}
                  >
                    {user.position}
                  </button>
                </div>
                <div className="mt-3">
                  <p className="text-[#000000] text-lg font-bold">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-[#676767] text-base font-normal">
                    {user.age} tuổi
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

            {/* Lần 3 */}
            {candidate.map((user) => (
              <div
                key={`three-${user.id}`}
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
                      user.position === "Full-stack Developer"
                        ? "w-36 bg-[#F0F9FF] text-[#026AA2]"
                        : user.position === "Project Manager"
                        ? "w-32 bg-[#ECFCF3] text-[#027A48]"
                        : user.position === "Font-end Developer"
                        ? "w-36 bg-[#FEF3F2] text-[#B42318]"
                        : user.position === "Tester"
                        ? "w-16 bg-[#FFF6ED] text-[#C4320A]"
                        : "w-32 bg-[#DDDDDD] text-[#676767]"
                    }`}
                  >
                    {user.position}
                  </button>
                </div>
                <div className="mt-3">
                  <p className="text-[#000000] text-lg font-bold">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-[#676767] text-base font-normal">
                    {user.age} tuổi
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

            {/* lần 4 */}
            {candidate.map((user) => (
              <div
                key={`four-${user.id}`}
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
                      user.position === "Full-stack Developer"
                        ? "w-36 bg-[#F0F9FF] text-[#026AA2]"
                        : user.position === "Project Manager"
                        ? "w-32 bg-[#ECFCF3] text-[#027A48]"
                        : user.position === "Font-end Developer"
                        ? "w-36 bg-[#FEF3F2] text-[#B42318]"
                        : user.position === "Tester"
                        ? "w-16 bg-[#FFF6ED] text-[#C4320A]"
                        : "w-32 bg-[#DDDDDD] text-[#676767]"
                    }`}
                  >
                    {user.position}
                  </button>
                </div>
                <div className="mt-3">
                  <p className="text-[#000000] text-lg font-bold">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-[#676767] text-base font-normal">
                    {user.age} tuổi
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
