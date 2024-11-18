"use client";
import { useEffect, useState } from "react";

import axios from "axios";
import { Job } from "../../interface/user/JobList";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useDispatch, useSelector } from "react-redux";
import {
  addToJobSaved,
  getJobSavedById,
} from "../../services/jobSaved.service";

export default function JobSearch() {
  const [allJob, setAllJob] = useState<Job[]>([]);
  const [uniqueLocations, setUniqueLocations] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [searchPosition, setSearchPosition] = useState("");
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [filterByProfession, setFilterByProfession] = useState("");
  const [sortCreationDate, setSortCreationDate] = useState("");
  const dispatch = useDispatch();
  let userData = JSON.parse(localStorage.getItem("user") || "[]");
  const jobSaved = useSelector((state: any) => state.jobSaved.jobsSaved);
  useEffect(() => {
    if (userData.id) {
      dispatch(getJobSavedById(userData.id));
    }
  }, [dispatch, userData.id]);

  const handleAddJobToSave = async (job: any) => {
    const existJob = jobSaved.find((item: any) => item.jobs.id === job.id);
    if (!existJob) {
      const newJobSaved = {
        idUser: userData.id,
        jobs: {
          id: job.id,
          title: job.title,
          positionEmployee: job.positionEmployee,
          location: job.location,
          createAt: job.createAt,
          updateAt: job.updateAt,
          jobType: job.jobType,
          salaryFrom: job.salaryFrom,
          salaryTo: job.salaryTo,
          status: job.status,
          thumbnail: job.thumbnail,
          flagImage: job.flagImage,
          applyAcount: job.applyAcount,
        },
      };
      await dispatch(addToJobSaved(newJobSaved));
      alert("Thêm vào yêu thích thành công");
    } else {
      alert("Đã tồn tại trong yêu thích");
    }
  };
  const fetchDataJob = async () => {
    try {
      const professionFilter = filterByProfession
        ? `&profession=${filterByProfession}`
        : "";
      const response = await axios.get<Job[]>(
        `http://localhost:8080/jobs?positionEmployee_like=${searchPosition}${professionFilter}&_sort=createAt&_order=${sortCreationDate}`
      );
      setAllJob(response.data);
      const locations = Array.from(
        new Set(response.data.map((item:any) => item.location))
      );
      setUniqueLocations(locations);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDataJob();
  }, [filterByProfession, sortCreationDate]);

  const handleSearch = () => {
    fetchDataJob();
  };

  const handleLocationSelect = (location: string) => {
    setSelectedLocation(location);
    setIsLocationDropdownOpen(false);
  };

  const toggleLocationDropdown = () => {
    setIsLocationDropdownOpen(!isLocationDropdownOpen);
  };

  const filteredJobs = selectedLocation
    ? allJob.filter((job) => job.location === selectedLocation)
    : allJob;

  const [viewMode, setViewMode] = useState("listView");

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto  px-[120px] py-8">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
          <div className=" w-4/5 flex flex-col md:flex-row gap-4">
            <div className="relative w-full md:w-1/2">
              <input
                type="text"
                value={searchPosition}
                onChange={(e) => setSearchPosition(e.target.value)}
                className="w-full h-12 pl-10 pr-4 border rounded-md"
                placeholder="Vị trí ứng tuyển"
              />
              <img
                src="../src/assets/images/search-normal.svg"
                alt="icon"
                className="absolute top-1/2 left-3 transform -translate-y-1/2 w-5 h-5"
              />
            </div>
            <div className="relative w-full md:w-1/4">
              <img
                src="../src/assets/images/briefcase.svg"
                alt="icon"
                className="absolute top-1/2 left-3 transform -translate-y-1/2 w-5 h-5"
              />
              <select
                onChange={(e) => setFilterByProfession(e.target.value)}
                value={filterByProfession}
                className="w-full h-12 pl-10 pr-4 border rounded-md bg-white"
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
            <div className="relative w-full md:w-1/4">
              <img
                src="../src/assets/images/location.svg"
                alt="icon"
                className="absolute top-1/2 left-3 transform -translate-y-1/2 w-5 h-5"
              />
              <button
                onClick={toggleLocationDropdown}
                className="w-full h-12 pl-10 pr-4 border rounded-md bg-white text-left"
              >
                {selectedLocation || "Tất cả các địa điểm"}
              </button>
              {isLocationDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
                  <ul>
                    <li
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => handleLocationSelect("")}
                    >
                      Tất cả các địa điểm
                    </li>
                    {uniqueLocations.map((location, index) => (
                      <li
                        key={index}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => handleLocationSelect(location)}
                      >
                        {location}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={handleSearch}
            className="w-full md:w-auto h-12 bg-[#AB1F24] text-lg rounded-md font-semibold text-white px-6"
          >
            Tìm kiếm
          </button>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <h1 className="text-2xl font-bold mb-4 md:mb-0">Tất cả việc làm</h1>
          <div className="flex items-center">
            Sắp xếp theo :
            <select
              name=""
              id=""
              className="ml-2 text-[#BC2228] text-lg"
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
            <div className="flex gap-2">
              <img
                src="../src/assets/images/Row.jpg"
                onClick={() => setViewMode("listView")}
                className={`cursor-pointer ${
                  viewMode === "listView" ? "border-2 border-[#AB1F24]" : ""
                }`}
              />
              <img
                src="../src/assets/images/List.jpg"
                onClick={() => setViewMode("gridView")}
                className={`cursor-pointer ${
                  viewMode === "gridView" ? "border-2 border-[#AB1F24]" : ""
                }`}
              />
            </div>
          </div>
        </div>
        <p className="text-[16px]">
          Tìm thấy{" "}
          <span className="text-[#BC2228] font-medium">
            {filteredJobs.length}
          </span>{" "}
          việc làm phù hợp "
          <span className="text-[#BC2228] font-medium">
            {searchPosition || "Tất cả"}
          </span>{" "}
          "
        </p>
        <hr className="mt-6" />

        {filteredJobs.length === 0 ? (
          <div className="flex flex-col justify-center items-center mt-14">
            <img src="../src/assets/images/Frame.png" alt="No Results" />
            <p className="font-bold text-[20px] mt-4">
              Không có kết quả phù hợp với kết quả tìm kiếm của bạn
            </p>
            <p className="text-[#676767] text-[16px] mt-2 text-center">
              Hãy sử dụng một từ khóa hoặc tiêu chí lọc khác
            </p>
          </div>
        ) : viewMode === "listView" ? (
          <div className="w-full mt-[22px]">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="flex justify-between items-center border mt-[22px] rounded-md"
              >
                <div className="h-[160px] pt-[20px] p-4 flex">
                  <div className="w-[120px] mr-6">
                    <img
                      src={job.thumbnail}
                      alt=""
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  <div className="flex-grow">
                    <div>
                      <p className="text-[#AB1F24] text-xl font-semibold">
                        {job.title}
                      </p>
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
                      <div className="mt-2 flex gap-8">
                        <div className="flex gap-3 items-center">
                          <img
                            src="../src/assets/images/clock.jpg"
                            alt=""
                            className="w-[16px] h-[16px]"
                          />
                          <p className="text-[#3D3D3D]">
                            Cập nhật{" "}
                            {new Date(job.updateAt).toLocaleTimeString(
                              "vi-VN",
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}{" "}
                            giờ trước
                          </p>
                        </div>
                        <div className="flex gap-3 items-center">
                          <img
                            src={job.flagImage}
                            alt=""
                            className="w-[16px] h-[16px]"
                          />
                          <p className="text-[#3D3D3D]">{job.location}</p>
                        </div>
                        <div className="flex gap-3 items-center">
                          <img
                            src="../src/assets/images/briefcase.png"
                            alt=""
                            className="w-[16px] h-[16px]"
                          />
                          <p className="text-[#3D3D3D]">{job.jobType}</p>
                        </div>
                      </div>
                      <span className="text-[#848484] font-semibold h-[18px] flex items-center mt-2">
                        Còn{" "}
                        <span className="font-normal pl-1 pr-1">
                          {job.applyAcount}
                        </span>{" "}
                        ngày để ứng tuyển
                      </span>
                    </div>
                  </div>
                </div>
                <div className="w-[185px] h-[120px] mr-5">
                  <span className="flex justify-end text-lg text-[#BC2228] font-semibold">
                    {job.salaryFrom} - {job.salaryTo} man
                  </span>
                  <div className="flex justify-between items-center">
                    <div className="flex mt-14 gap-[12px] ml-3">
                      <button className="bg-[#AB1F24] font-semibold w-[120px] h-[40px] text-[#ffffff] rounded-md">
                        Ứng tuyển
                      </button>
                      <button
                        onClick={() => handleAddJobToSave(job)}
                        className="w-[40px] h-[40px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm"
                      >
                        <img src="../src/assets/images/heart.svg" alt="" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6 mt-[24px]">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="w-[405px] h-[230px] bg-[#ffffff] rounded-md border p-5"
              >
                <div className="flex gap-5">
                  <div className="w-36">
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
                    Cập nhật
                    <b className="mr-1 ml-1">
                      {new Date(job.updateAt).toLocaleTimeString("vi-VN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </b>
                    giờ trước - Còn <b>{job.applyAcount}</b> ngày để ứng tuyển
                  </span>
                  <button
                    onClick={() => handleAddJobToSave(job)}
                    className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm"
                  >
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
        )}
      </div>
      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
}
