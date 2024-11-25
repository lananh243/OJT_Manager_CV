import { useEffect, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Decor02 from "../../assets/images/Banner_IMG.png";
import { Job } from "../../interface/user/JobList";
import { Input, Select } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { filterAndPaginationJob } from "@/api/jobApi";
import { Candidate } from "@/interface/user/Candidate";
import { filterCandidateByExperience } from "@/api/candidateApi";
import { HeartFilled, HeartOutlined } from "@ant-design/icons";

export default function Home() {
  const [allJob, setAllJob] = useState<Job[]>([]);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);
  const [totalRecord, setTotalRecord] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [searchTitle, setSearchTitle] = useState<string>("");
  const [filterByAddress, setFilterByAddress] = useState("");
  const [selectedaddress, setSelectedAddress] = useState("");
  const fetchDataJob = async () => {
    try {
      const locationFilter = filterByAddress
        ? `&address=${filterByAddress}`
        : "";
      const response = await filterAndPaginationJob(
        currentPage,
        pageSize,
        locationFilter
      );

      if (response.headers["x-total-count"]) {
        const totalRecords = parseInt(response.headers["x-total-count"]);
        setTotalRecord(totalRecords);
        setTotalPages(Math.ceil(totalRecords / pageSize));
      }
      setAllJob(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // lấy những địa điểm không trùng nhau ra
  const uniqueAddress = [...new Set(allJob.map((job: any) => job.address))];

  useEffect(() => {
    fetchDataJob();
  }, [currentPage, pageSize, filterByAddress]);

  useEffect(() => {
    // Mỗi khi filterByAddress thay đổi, reset trang về 1
    setCurrentPage(1);
  }, [filterByAddress]);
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
  const handleDetaiJob = (id: number) => {
    navigate(`/job-detail/${id}`);
    window.scrollTo(0, 0);
  };

  const handleaddressFilter = (address: string) => {
    setSelectedAddress(address); // Cập nhật địa chỉ được chọn
    setFilterByAddress(address); // Cập nhật trạng thái lọc theo địa chỉ
    fetchDataJob(); // Gọi lại API để lấy dữ liệu công việc mới
  };

  // Ứng viên nổi bật

  const [candidates, setCandidates] = useState<Candidate[]>([]);

  const fetchDataCandidate = async () => {
    try {
      const filteredUsers = await filterCandidateByExperience();
      setCandidates(filteredUsers);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDataCandidate();
  }, []);

  const handleDetailCandidate = (id: number) => {
    navigate(`/candidate-detail/${id}`);
    window.scrollTo(0, 0);
  };
  return (
    <div className="flex flex-col">
      <Header />
      <div
        className="w-full relative h-[435px] bg-no-repeat bg-cover"
        style={{ backgroundImage: `url(${Decor02})`, width: "full" }}
      >
        <img
          className="absolute top-0 left-0 right-0 bottom-0 h-full w-full"
          src="../src/assets/images/Cover.png"
          alt=""
        />

        <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center flex-col">
          <h1 className="font-bold text-[48px] text-white">
            Tìm kiếm việc làm cùng Rikkei Jobs!
          </h1>
          <div className="flex justify-between mt-[24px]">
            <div className="flex gap-[12px]">
              {/* tìm kiếm theo title */}
              <div className="relative">
                <Input
                  value={searchTitle}
                  onChange={(e) => setSearchTitle(e.target.value)}
                  type="text"
                  className="w-[418px] h-[48px] pl-10 pr-20 border rounded-md"
                  placeholder="Vị trí ứng tuyển"
                />
                <img
                  src="../src/assets/images/search-normal.png"
                  alt="icon"
                  className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
                />
              </div>
              <div className="flex gap-[24px]">
                <div className="relative ">
                  <Select
                    value={filterByAddress}
                    className="w-[205px] h-[48px] rounded-md bg-[#FFFFFF]"
                    onChange={(value) => setFilterByAddress(value)}
                    options={[
                      {
                        value: "",
                        label: (
                          <div className="flex items-center">
                            <img
                              src="../src/assets/images/location.svg"
                              alt="icon"
                              className="mr-3 w-[20px] h-[20px]"
                            />
                            Tất cả các địa điểm
                          </div>
                        ),
                      },
                      ...uniqueAddress.map((address) => ({
                        value: address,
                        label: (
                          <div className="flex items-center">
                            <img
                              src="../src/assets/images/location.svg"
                              alt="icon"
                              className="mr-3 w-[20px] h-[20px]"
                            />
                            {address}
                          </div>
                        ),
                      })),
                    ]}
                  />
                </div>
              </div>
              <button
                onClick={() => setSearchTitle(searchTitle)}
                className="w-[140px] h-[48px] bg-[#AB1F24] text-lg rounded-md font-semibold text-white ml-[10px]"
              >
                Tìm kiếm
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-[120px] mt-[60px]">
        <div className="w-full h-auto flex justify-between items-center mb-4">
          <h1 className="text-2xl sm:text-3xl font-bold">Việc làm nổi bật</h1>
          <Link
            to="/apply-job"
            className="flex items-center gap-1 text-[#BC2228] cursor-pointer font-semibold"
          >
            Xem tất cả
            <img
              className="w-5 h-5"
              src="../src/assets/images/arrow-up-right.png"
              alt=""
            />
          </Link>
        </div>

        <div className="flex justify-between ">
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => handleaddressFilter("")}
              className={`${
                selectedaddress === "" && "bg-red-500 text-white"
              } bg-gray-100 outline-none rounded px-4 py-2`}
            >
              Tất cả
            </button>
            {uniqueAddress.map((address) => (
              <button
                key={address}
                onClick={() => handleaddressFilter(address)}
                className={`bg-gray-100 rounded px-4 py-2 outline-none ${
                  selectedaddress === address ? "bg-red-500 text-white" : ""
                }`}
              >
                {address}
              </button>
            ))}
          </div>
          {/* Lọc với Select */}
          <Select
            className="h-10 bg-[#efeded] w-[276px]"
            placeholder={
              <p>
                Lọc theo: <b>Địa điểm</b>
              </p>
            }
            value={filterByAddress || undefined}
            options={[
              {
                value: "",
                label: (
                  <div className="flex items-center">
                    <img
                      src="../src/assets/images/location.svg"
                      alt="icon"
                      className="mr-3 w-[20px] h-[20px]"
                    />
                    Tất cả các địa điểm
                  </div>
                ),
              },
              ...uniqueAddress.map((address) => ({
                value: address,
                label: (
                  <div className="flex items-center">
                    <img
                      src="../src/assets/images/location.svg"
                      alt="icon"
                      className="mr-3 w-[20px] h-[20px]"
                    />
                    {address}
                  </div>
                ),
              })),
            ]}
          ></Select>
        </div>

        <div className="container mx-auto py-8">
          {allJob.length === 0 ? (
            <div className="flex flex-col justify-center items-center mt-14">
              <img src="../src/assets/images/Frame.png" alt="No Results" />
              <p className="font-bold text-[20px] mt-4">
                Không có kết quả phù hợp với kết quả tìm kiếm của bạn
              </p>
              <p className="text-[#676767] text-[16px] mt-2 text-center">
                Hãy sử dụng một từ khóa hoặc tiêu chí lọc khác
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-[24px]">
              {allJob.map((job) => (
                <div
                  key={job.id}
                  className="bg-[#ffffff] rounded-md border p-5"
                >
                  <div className="flex gap-5">
                    <div className="w-36">
                      <img
                        onClick={() => handleDetaiJob(job.id)}
                        src={job.thumbnail}
                        alt=""
                      />
                    </div>
                    <div className="w-full">
                      <h1 className="font-semibold text-lg w-[256px]">
                        {job.title}
                      </h1>
                      <div className="flex flex-wrap gap-2">
                        {job.positionEmployee.map((position, index) => (
                          <button
                            key={index}
                            className={`mt-3 h-[26px] rounded-2xl font-medium ${
                              position === "Senior"
                                ? "w-[63px] bg-[#FEF3F2] text-[#B42318]"
                                : position === "Fresher"
                                ? "w-[70px] bg-[#ECFDF3] text-[#027A48]"
                                : position === "Junior"
                                ? "w-[62px] bg-[#EEF4FF] text-[#6941C6]"
                                : position === "Middle"
                                ? "w-[66px] bg-[#FFF6ED] text-[#C4320A]"
                                : "w-[27px] bg-[#DDDDDD] text-[#676767] rounded-full"
                            }`}
                          >
                            {position}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className=" pt-4 flex gap-5">
                    <div className="flex gap-2 items-center">
                      <img
                        src="../src/assets/images/money.svg"
                        alt=""
                        className="w-6 h-6"
                      />
                      <p className="text-[#3D3D3D] whitespace-nowrap">
                        {job.salaryFrom} - {job.salaryTo} man
                      </p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <img src={job.flagImage} alt="" className="w-6 h-6" />
                      <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                        {job.address}
                      </p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <img
                        src="../src/assets/images/briefcase.png"
                        alt=""
                        className="w-6 h-6"
                      />
                      <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                        {job.type}
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 flex justify-between">
                    <span className="text-[#848484] font-normal text-sm whitespace-nowrap">
                      Cập nhật{" "}
                      {new Date(job.updateAt).toLocaleTimeString("vi-VN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      giờ trước - Còn <b>{job.applyAcount}</b> ngày để ứng tuyển
                    </span>
                    <button
                      onClick={() => handleAddJobToSave(job)}
                      className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm"
                    >
                      <HeartFilled style={{ color: "red" }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="mt-8 float-end flex">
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
          <div className="flex gap-3 ml-2">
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

      <div className="bg-[#faf8f8] h-[487px] mt-[80px] px-[120px]">
        <div className="flex justify-between">
          <h1 className="text-2xl sm:text-3xl font-bold mt-[80px]">
            Ứng viên nổi bật
          </h1>
          <Link
            to="/candidate"
            className="flex items-center gap-1 text-[#BC2228] cursor-pointer font-semibold"
          >
            Xem tất cả
            <img
              className="w-5 h-5"
              src="../src/assets/images/arrow-up-right.png"
              alt=""
            />
          </Link>
        </div>
        <div className="mt-[24px] grid gap-[24px] grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {candidates.map((user: any) => (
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
                    : "N/A"}{" "}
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
      </div>
      <div className="relative w-full h-[480px]">
        {/* Background Image */}
        <img
          src="../src/assets/images/Img 1.png"
          alt=""
          className="w-full h-full object-cover"
        />

        {/* Statistics Cards */}
        <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Single Statistic Card */}
            <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-full sm:w-[400px] h-[120px] flex flex-col justify-start">
              <p className="text-lg text-[#505050] font-bold mb-0.5">
                Số năm kinh nghiệm
              </p>
              <p className="text-[48px] text-[#BC2228] font-bold leading-tight">
                10+
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-full sm:w-[400px] h-[120px] flex flex-col justify-start">
              <p className="text-lg text-[#505050] font-bold mb-0.5">
                Khách hàng quốc tế
              </p>
              <p className="text-[48px] text-[#BC2228] font-bold leading-tight">
                500+
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-full sm:w-[400px] h-[120px] flex flex-col justify-start">
              <p className="text-lg text-[#505050] font-bold mb-0.5">
                Dự án thành công
              </p>
              <p className="text-[48px] text-[#BC2228] font-bold leading-tight">
                1000+
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-full sm:w-[400px] h-[120px] flex flex-col justify-start">
              <p className="text-lg text-[#505050] font-bold mb-0.5">
                Văn phòng và chi nhánh
              </p>
              <p className="text-[48px] text-[#BC2228] font-bold leading-tight">
                10
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-full sm:w-[400px] h-[120px] flex flex-col justify-start">
              <p className="text-lg text-[#505050] font-bold mb-0.5">
                Top công ty Công nghệ Việt Nam
              </p>
              <p className="text-[48px] text-[#BC2228] font-bold leading-tight">
                Top 3
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-full sm:w-[400px] h-[120px] flex flex-col justify-start">
              <p className="text-lg text-[#505050] font-bold mb-0.5">
                Tỷ lệ khách hàng hài lòng
              </p>
              <p className="text-[48px] text-[#BC2228] font-bold leading-tight">
                97%
              </p>
            </div>
          </div>
        </div>
      </div>

      <img
        className="w-[full]"
        src="../src/assets/images/5 - đối tác.png"
        alt=""
      />

      <Footer />
    </div>
  );
}
