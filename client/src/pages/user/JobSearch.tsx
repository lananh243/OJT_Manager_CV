"use client";
import { useEffect, useState } from "react";

import axios from "axios";
import { Job } from "../../interface/user/JobList";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function JobSearch() {
  const [allJob, setAllJob] = useState<Job[]>([]);
  const [uniqueLocations, setUniqueLocations] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [searchPosition, setSearchPosition] = useState("");
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);

  const fetchDataJob = async () => {
    try {
      const response = await axios.get<Job[]>(
        `http://localhost:8080/jobs?positionEmployee_like=${searchPosition}`
      );
      setAllJob(response.data);
      const locations = Array.from(
        new Set(response.data.map((item) => item.location))
      );
      setUniqueLocations(locations);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDataJob();
  }, []);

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

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
          <div className="w-full md:w-3/4 flex flex-col md:flex-row gap-4">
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
              <select className="w-full h-12 pl-10 pr-4 border rounded-md bg-white">
                <option value="">Tất cả các ngành nghề</option>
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
            <span className="mr-4">Sắp xếp theo :</span>
            <div className="flex items-center mr-4">
              <span className="text-[#BC2228] text-lg mr-2">Mới nhất</span>
              <img
                src="../src/assets/images/arrow-down.svg"
                className="w-5 h-5"
                alt=""
              />
            </div>
            <div className="flex gap-2">
              <img src="../src/assets/images/Row.jpg" alt="" />
              <img src="../src/assets/images/List.jpg" alt="" />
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
        <hr className="mb-6" />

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
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job: any) => (
              <div key={job.id} className="bg-white rounded-md border p-5">
                <div className="flex gap-5">
                  <div className="w-36">
                    <img src={job.thumbnail} alt="" className="w-full" />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-semibold text-lg mb-2">{job.title}</h2>
                    {job.positionEmployee.map((position:any, index:number) => (
                      <button
                        key={index}
                        className={`px-3 py-1 flex-col-1 gap-[10px] text-sm font-medium rounded-full ${
                          position === "Senior"
                            ? "w-[63px] bg-[#FEF3F2] text-[#B42318]"
                            : position === "Fresher"
                            ? "w-[70px] bg-[#ECFDF3] text-[#027A48]"
                            : position === "Junior"
                            ? "w-[62px] bg-[#EEF4FF] text-[#6941C6]"
                            : position === "Middle"
                            ? "w-[66px] bg-[#FFF6ED] text-[#C4320A]"
                            : "w-[30px] bg-[#DDDDDD] text-[#676767] rounded-full"
                        }`}
                      >
                        {position}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 mt-4">
                  <div className="flex items-center">
                    <img
                      src="../src/assets/images/money.svg"
                      alt=""
                      className="w-6 h-6 mr-2"
                    />
                    <p className="text-[#3D3D3D]">
                      {job.salaryFrom}-{job.salaryTo} man
                    </p>
                  </div>
                  <div className="flex items-center">
                    <img src={job.flagImage} alt="" className="w-6 h-6 mr-2" />
                    <p className="text-[#3D3D3D]">{job.location}</p>
                  </div>
                  <div className="flex items-center">
                    <img
                      src="../src/assets/images/briefcase.png"
                      alt=""
                      className="w-6 h-6 mr-2"
                    />
                    <p className="text-[#3D3D3D]">{job.jobType}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-[#848484] text-sm">
                    Cập nhật {job.createAt} - Còn <b>{job.updateAt}</b> ngày để
                    ứng tuyển
                  </span>
                  <button className="w-8 h-8 bg-white flex items-center justify-center rounded-md border border-[#DDDDDD] shadow-sm">
                    <img
                      src="../src/assets/images/heart.svg"
                      alt=""
                      className="w-4 h-4"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
