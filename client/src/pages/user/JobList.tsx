import axios from "axios";
import Footer from "../../components/Footer";
import { ChangeEvent, useCallback, useEffect, useState } from "react";
import { Job } from "../../interface/user/user";
import Header from "../../components/Header";
import { Link, useNavigate } from "react-router-dom";

export default function JobList() {
  const [listJob, setListJob] = useState<Job[]>([]); // Cập nhật kiểu nếu cần
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(3);
  const [totalRecord, setTotalRecord] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0); // Thêm biến này để lưu số trang
  const [filterByAddress, setFilterByAddress] = useState("");
  const [filterByProfession, setFilterByProfession] = useState("");

  const [sortCreationDate, setSortCreationDate] = useState("");
  const fetchDataListJob = useCallback(async () => {
    try {
      const locationFilter = filterByAddress
        ? `&location=${filterByAddress}`
        : "";

      const professionFilter = filterByProfession
        ? `&profession=${filterByProfession}`
        : "";
      const response = await axios.get(
        `http://localhost:8080/jobs?positionEmployee_like=${searchTerm.trim()}&_page=${currentPage}&_limit=${pageSize}${locationFilter}${professionFilter}&_sort=createAt&_order=${sortCreationDate}`
      );

      if (response.headers["x-total-count"]) {
        const totalRecords = parseInt(response.headers["x-total-count"]);
        setTotalRecord(totalRecords);
        setTotalPages(Math.ceil(totalRecords / pageSize));
      }

      setListJob(response.data);
    } catch (error) {
      console.log(error);
    }
  }, [
    searchTerm,
    currentPage,
    pageSize,
    filterByAddress,
    filterByProfession,
    sortCreationDate,
  ]);

  useEffect(() => {
    fetchDataListJob();
  }, [fetchDataListJob]);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleSearchClick = () => {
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
  const handleDetaiJob = (id: number) => {
    navigate(`/job-detail/${id}`);
    window.scrollTo(0, 0);
  };

  return (
    <div>
      <Header />
      <div className="w-full h-[340px] m-auto">
        <img
          src="../src/assets/images/1 - Banner copy.png"
          className="h-full"
          alt=""
        />
      </div>
      <div className="w-[1270px] m-auto mt-[100px]">
        <div className="flex justify-between">
          <div className="w-[1070px] flex justify-between">
            <div className="relative w-[583px]">
              <input
                type="text"
                className="w-full h-[48px] pl-10 pr-20 border rounded-md"
                placeholder="Vị trí ứng tuyển"
                value={inputValue}
                onChange={handleSearchChange}
              />
              <img
                src="../src/assets/images/Vector.svg"
                alt="icon"
                className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
              />

              <img
                src="../src/assets/images/straightLine.svg"
                alt=""
                className="pl-7 absolute top-[30px]"
              />
            </div>
            <div className="relative w-[230px]">
              <img
                src="../src/assets/images/briefcase.svg"
                alt="icon"
                className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
              />
              <select
                name=""
                id=""
                className="w-full h-[48px] border pl-10 rounded-md bg-[#FFFFFF]"
                onChange={(e) => setFilterByProfession(e.target.value)}
                value={filterByProfession}
              >
                <option value="">Tất cả các ngành nghề</option>
                <option value="Lập trình viên">Lập trình viên</option>
                <option value="Quản trị hệ thống">Quản trị hệ thống</option>
                <option value="Quản trị cơ sở dữ liệu">
                  Quản trị cơ sở dữ liệu
                </option>
                <option value="Kỹ sư mạng">Kỹ sư mạng</option>
                <option value="Kỹ sư kiểm thử phần mềm">
                  Kỹ sư kiểm thử phần mềm
                </option>
                <option value="Chuyên viên thực tế ảo">
                  Chuyên viên thực tế ảo
                </option>
              </select>
            </div>

            <div className="relative w-[205px]">
              <img
                src="../src/assets/images/location.svg"
                alt="icon"
                className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
              />
              <select
                name=""
                id=""
                className="w-full h-[48px] border pl-10 rounded-md bg-[#FFFFFF]"
                onChange={(e) => setFilterByAddress(e.target.value)}
                value={filterByAddress}
              >
                <option value="">Tất cả các địa điểm</option>
                <option value="Việt Nam">Việt Nam</option>
                <option value="Nhật Bản">Nhật Bản</option>
                <option value="Mỹ">Mỹ</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleSearchClick}
            className="w-[140px] h-[48px] bg-[#AB1F24] text-lg rounded-md font-semibold text-white"
          >
            Tìm kiếm
          </button>
        </div>
        <div className="flex justify-between mt-[48px] h-[56px] ">
          <h1 className="text-2xl font-bold">Tất cả việc làm</h1>
          <div className="flex items-center">
            Sắp xếp theo :
            <select
              name=""
              id=""
              className="ml-2"
              onChange={(e) => setSortCreationDate(e.target.value)}
              value={sortCreationDate}
            >
              <option className=" text-[#BC2228] text-lg" value="asc">
                Mới nhất
              </option>
              <option className=" text-[#BC2228] text-lg" value="desc">
                Cũ nhất
              </option>
            </select>
            <div className="flex gap-2 pl-5">
              <Link to="/apply-job" className="cursor-pointer">
                <img src="../src/assets/images/Row.jpg" alt="" />
              </Link>

              <Link to="/list-job" className="cursor-pointer">
                <img src="../src/assets/images/List.jpg" alt="" />
              </Link>
            </div>
          </div>
        </div>
        <hr />

        <div className="grid grid-cols-3 gap-6 mt-[24px]">
          {/* Lần render thứ nhất */}
          {listJob.map((job) => (
            <div
              key={`first-${job.id}`}
              className="w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5"
            >
              <div className="flex gap-5">
                <div className="w-36" onClick={() => handleDetaiJob(job.id)}>
                  <img src={job.thumbnail} alt="" />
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
              <div className="flex gap-5 pt-4">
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
                    {job.location}
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/briefcase.png"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                    {job.jobType}
                  </p>
                </div>
              </div>
              <div className="pt-4 flex justify-between">
                <span className="text-[#848484] font-normal text-sm whitespace-nowrap">
                  Cập nhật 3 giờ trước - Còn <b>{job.applyAcount}</b> ngày để
                  ứng tuyển
                </span>
                <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                  <img
                    src="../src/assets/images/heart.svg"
                    alt=""
                    className="w-[16px] h-[16px]"
                  />
                </button>
              </div>
            </div>
          ))}

          {/* Lần render thứ hai */}
          {listJob.map((job) => (
            <div
              key={`second-${job.id}`}
              className="w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5"
            >
              <div className="flex gap-5">
                <div onClick={() => handleDetaiJob(job.id)} className="w-36">
                  <img src={job.thumbnail} alt="" />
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
              <div className="flex gap-5 pt-4">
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
                    {job.location}
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/briefcase.png"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                    {job.jobType}
                  </p>
                </div>
              </div>
              <div className="pt-4 flex justify-between">
                <span className="text-[#848484] font-normal text-sm whitespace-nowrap">
                  Cập nhật 3 giờ trước - Còn <b>{job.applyAcount}</b> ngày để
                  ứng tuyển
                </span>
                <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                  <img
                    src="../src/assets/images/heart.svg"
                    alt=""
                    className="w-[16px] h-[16px]"
                  />
                </button>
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
      <div className="pt-36">
        <Footer />
      </div>
    </div>
  );
}
