import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Decor02 from "../../assets/images/Banner_IMG.png";
import { Job } from "../../interface/user/JobList";
import axios from "axios";
import moment from "moment";
import { Input, Select } from "antd";

export default function Home() {
  const [allJob, setAllJob] = useState<Job[]>([]);
  const [uniqueaddresss, setUniqueaddresss] = useState<string[]>([]);
  const [selectedaddress, setSelectedaddress] = useState<string>("");
  const [searchTitle, setSearchTitle] = useState<string>("");

  const fetchDataJob = async () => {
    try {
      const response = await axios.get<Job[]>(`http://localhost:8080/jobs`);
      setAllJob(response.data);
      const addresss = Array.from(
        new Set(response.data.map((item) => item.address))
      );
      setUniqueaddresss(addresss);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDataJob();
  }, []);

  const filteredJobs = allJob.filter((job) => {
    return (
      (!selectedaddress || job.address === selectedaddress) &&
      (!searchTitle ||
        job.title.toLowerCase().includes(searchTitle.toLowerCase()))
    );
  });

  const handleaddressFilter = (address: string) => {
    setSelectedaddress(address);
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
          <div className="flex justify-between">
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
                <div className="relative">
                  <img
                    src="../src/assets/images/address.png"
                    alt="icon"
                    className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
                  />
                  <select
                    className="bg-gray-100 px-4 py-2 w-[204px] h-[48px] pl-10 pr-10 border rounded "
                    onChange={(e) => handleaddressFilter(e.target.value)}
                    value={selectedaddress}
                  >
                    <option value="">Tất cả địa điểm</option>
                    {uniqueaddresss.map((address) => (
                      <option key={address} value={address}>
                        {address}
                      </option>
                    ))}
                  </select>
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

      <div className="w-full pl-[120px] pr-[120px] pb-[136px] mt-[60px]">
        <div className="w-full h-auto flex justify-between items-center mb-4">
          <h1 className="text-2xl sm:text-3xl font-bold">Việc nổi bật</h1>
          <p className="flex items-center gap-1 text-[#BC2228] cursor-pointer font-semibold">
            Xem tất cả
            <img
              className="w-5 h-5"
              src="../src/assets/images/arrow-up-right.png"
              alt=""
            />
          </p>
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
            {uniqueaddresss.map((address) => (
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
            className="h-10 w-[276px]"
            placeholder={
              <p>
                Lọc theo: <b>Địa điểm</b>
              </p>
            }
            onChange={handleaddressFilter}
            value={selectedaddress || undefined}
            options={[
              { label: "Tất cả địa điểm", value: "" },
              ...uniqueaddresss.map((address) => ({
                label: address,
                value: address,
              })),
            ]}
          ></Select>
        </div>

        <div className="container mx-auto py-8">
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
              {filteredJobs.map((job) => (
                <div key={job.id} className="bg-white rounded-md border p-5">
                  <div className="flex gap-5">
                    <div className="w-36">
                      <img src={job.thumbnail} alt="" className="w-full" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-semibold text-lg mb-2">
                        {job.title}
                      </h2>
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
                      <img
                        src={job.flagImage}
                        alt=""
                        className="w-6 h-6 mr-2"
                      />
                      <p className="text-[#3D3D3D]">{job.address}</p>
                    </div>
                    <div className="flex items-center">
                      <img
                        src="../src/assets/images/briefcase.png"
                        alt=""
                        className="w-6 h-6 mr-2"
                      />
                      <p className="text-[#3D3D3D]">{job.type}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-[12px] text-gray-600">
                      Cập nhật {moment(job.createAt).format("DD/MM/YYYY")} - Còn{" "}
                      <b>
                        {moment(job.expireAt).diff(
                          moment(job.createAt),
                          "days"
                        )}
                      </b>{" "}
                      ngày để ứng tuyển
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
      </div>

      <div className="relative w-full h-[480px] py-[10px]">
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
