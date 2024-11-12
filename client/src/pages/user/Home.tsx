import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Decor02 from "../../assets/images/Banner_IMG.png";
import { Job } from "../../interface/user/JobList";
import axios from "axios";

export default function Home() {
  const [allJob, setAllJob] = useState<Job[]>([]);
  const [uniqueLocations, setUniqueLocations] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [searchTitle, setSearchTitle] = useState<string>("");

  const fetchDataJob = async () => {
    try {
      const response = await axios.get<Job[]>(`http://localhost:8080/jobs`);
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

  const filteredJobs = allJob.filter((job) => {
    return (
      (!selectedLocation || job.location === selectedLocation) &&
      (!searchTitle ||
        job.title.toLowerCase().includes(searchTitle.toLowerCase()))
    );
  });

  const handleLocationFilter = (location: string) => {
    setSelectedLocation(location);
  };

  return (
    <div className="flex flex-col">
      <Header />
      <div
        className="w-full max-h-[435px] bg-no-repeat bg-contain"
        style={{ backgroundImage: `url(${Decor02})`, width: "full" }}
      >
        <img
          className="relative "
          src="../src/assets/images/Cover.png"
          alt=""
        />
        <img
          className="relative bottom-[379px]"
          src="../src/assets/images/Decor-banner.png"
          alt=""
        />
        <img
          className="relative bottom-[616px] ml-[430px]"
          src="../src/assets/images/Decor-banner2.png"
          alt=""
        />
        <img
          className="relative bottom-[872px] ml-[786px]"
          src="../src/assets/images/Decor 1111.png"
          alt=""
        />
        <div className="absolute bottom-[250px] ml-[240px]">
          <h1 className="font-bold text-[48px] text-white">
            Tìm kiếm việc làm cùng Rikkei Jobs!
          </h1>
          <div className="flex justify-between">
            <div className="flex gap-[12px]">
              {/* tìm kiếm theo title */}
              <div className="relative">
                <input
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
                <div className="relative">
                  {/* <input type="text" className="w-[204px] h-[48px] pl-10 pr-10 border rounded" placeholder="Tất cả địa điểm" /> */}
                  <img
                    src="../src/assets/images/location.png"
                    alt="icon"
                    className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
                  />
                  <select
                    className="bg-gray-100 rounded px-4 py-2 w-[204px] h-[48px] pl-10 pr-10 border "
                    onChange={(e) => handleLocationFilter(e.target.value)}
                    value={selectedLocation}
                  >
                    <option value="">Tất cả địa điểm</option>
                    {uniqueLocations.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                  {/* <img src="../src/assets/images/arrow-down.png" alt="arrow" className="absolute top-1/2 right-3 transform -translate-y-1/2 pointer-events-none w-[20px] h-[20px]" /> */}
                </div>
              </div>
              <button
                onClick={() => setSearchTitle(searchTitle)}
                className="w-[140px] h-[48px] bg-[#AB1F24] text-lg rounded-md font-semibold text-white"
              >
                Tìm kiếm
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full pl-[120px] pr-[120px] pb-[136px]">
        <div className="w-full h-auto flex justify-between items-center mb-4">
          <h1 className="text-2xl sm:text-3xl font-bold">Việc nổi bật</h1>
          <p className="flex items-center text-blue-600 cursor-pointer">
            Xem tất cả
            <img
              className="w-5 h-5 ml-2"
              src="../src/assets/images/arrow-up-right.png"
              alt=""
            />
          </p>
        </div>

        <div className="w-full h-auto flex justify-between items-center flex-wrap gap-4">
          <div className="flex justify-between ">
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => handleLocationFilter("")}
                className="bg-red-500 text-white rounded px-4 py-2"
              >
                Tất cả
              </button>
              {uniqueLocations.map((location) => (
                <button
                  key={location}
                  onClick={() => handleLocationFilter(location)}
                  className={`bg-gray-100 rounded px-4 py-2 ${
                    selectedLocation === location ? "bg-red-500 text-white" : ""
                  }`}
                >
                  {location}
                </button>
              ))}
            </div>
            {/* Lọc với Select */}
            <div className="flex ml-[370px]">
              <select
                className="bg-gray-100 rounded px-4 py-2"
                onChange={(e) => handleLocationFilter(e.target.value)}
                value={selectedLocation}
              >
                <option value="">Lọc theo: Địa điểm</option>
                {uniqueLocations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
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
            <div className="grid grid-cols-3 gap-16 mt-[24px]">
              {filteredJobs.map((job) => (
                <div
                  key={`first-${job.id}`}
                  className="w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5"
                >
                  <div className="flex gap-5">
                    <div
                      className="w-36"
                      onClick={() => handleDetaiJob(job.id)}
                    >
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
                      Cập nhật 3 giờ trước - Còn <b>{job.applyAcount}</b> ngày
                      để ứng tuyển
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
            // <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            //   {filteredJobs.map((job) => (
            //     <div key={job.id} className="bg-white rounded-md border p-5">
            //       <div className="flex gap-5">
            //         <div className="w-36">
            //           <img src={job.thumbnail} alt="" className="w-full" />
            //         </div>
            //         <div className="flex-1">
            //           <h2 className="font-semibold text-lg mb-2">{job.title}</h2>
            //           <button className={`px-3 py-1 text-sm font-medium rounded-full ${job.positionEmployee.includes("Senior") ? "bg-[#FEF3F2] text-[#B42318]" : "bg-[#ECFDF3] text-[#027A48]"}`}>
            //             {job.positionEmployee.join(", ")}
            //           </button>
            //         </div>
            //       </div>
            //       <div className="flex flex-wrap gap-4 mt-4">
            //         <div className="flex items-center">
            //           <img src="../src/assets/images/money.svg" alt="" className="w-6 h-6 mr-2" />
            //           <p className="text-[#3D3D3D]">{job.salaryFrom}-{job.salaryTo} man</p>
            //         </div>
            //         <div className="flex items-center">
            //           <img src={job.flagImage} alt="" className="w-6 h-6 mr-2" />
            //           <p className="text-[#3D3D3D]">{job.location}</p>
            //         </div>
            //         <div className="flex items-center">
            //           <img src="../src/assets/images/briefcase.png" alt="" className="w-6 h-6 mr-2" />
            //           <p className="text-[#3D3D3D]">{job.jobType}</p>
            //         </div>
            //       </div>
            //       <div className="flex justify-between items-center mt-4">
            //         <span className="text-[#848484] text-sm">
            //           Cập nhật {job.createAt} - Còn <b>{job.updateAt}</b> ngày để ứng tuyển
            //         </span>
            //         <button className="w-8 h-8 bg-white flex items-center justify-center rounded-md border border-[#DDDDDD] shadow-sm">
            //           <img src="../src/assets/images/heart.svg" alt="" className="w-4 h-4" />
            //         </button>
            //       </div>
            //     </div>
            //   ))}
            // </div>
          )}
        </div>
      </div>

      <div className="relative w-full h-[480px] py-[10px]">
        {/* Background Image */}
        <img
          src="../src/assets/images/Img 1.png"
          alt=""
          className="w-full h-full object-cover"
        />

        {/* Statistics Cards */}
        <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6 md:px-8 ">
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
