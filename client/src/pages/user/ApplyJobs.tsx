import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useEffect, useState } from "react";
import { Job } from "../../interface/user/user";
import axios from "axios";

export default function ApplyJobs() {
  const [listJob, setListJob] = useState<Job[]>([]);
  const fetchDataListJob = async () => {
    const response = await axios.get("http://localhost:8080/jobs");
    setListJob(response.data);
  };
  useEffect(() => {
    fetchDataListJob();
  }, []);
  return (
    <div>
      <Header />
      <div>
        <div className=" h-[340px] m-auto">
          <img
            src="../src/assets/images/1 - Banner copy.png"
            className="h-full"
            alt=""
          />
        </div>
        <div className="w-[1270px] m-auto mt-[60px]">
          <div className="flex justify-between">
            <div className="w-[1070px] flex justify-between">
              <div className="relative w-[583px]">
                <input
                  type="text"
                  className="w-full h-[48px] pl-10 pr-20 border rounded-md"
                  placeholder="Vị trí ứng tuyển"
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
                >
                  <option value="">Tất cả các ngành nghề</option>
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
                >
                  <option value="">Tất cả các địa điểm</option>
                </select>
              </div>
            </div>

            <button className="w-[140px] h-[48px] bg-[#AB1F24] text-lg rounded-md font-semibold text-white">
              Tìm kiếm
            </button>
          </div>
          <div className="flex justify-between mt-[48px] h-[56px] ">
            <h1 className="text-2xl font-bold">Tất cả việc làm</h1>
            <div className="flex items-center">
              Sắp xếp theo :
              <div className="flex pl-4 items-center gap-6">
                <span className=" text-[#BC2228] text-lg">Mới nhất</span>
                <img
                  src="../src/assets/images/arrow-down.svg"
                  className=" w-[20px] h-[20px]"
                  alt=""
                />
              </div>
              <div className="flex gap-2 pl-5">
                <img src="../src/assets/images/Row.jpg" alt="" />

                <img src="../src/assets/images/List.jpg" alt="" />
              </div>
            </div>
          </div>
          <hr />

          <div className="w-full">
            {listJob.map((job) => {
              return (
                <div className="flex mt-[22px] border rounded-md justify-between items-center">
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
                        <p className="text-[#AB1F24] text-2xl font-semibold">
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
                              Cập nhật 3 giờ trước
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
                        <span className="text-[#848484] font-semibold h-[18px] flex items-center mt-2 text-base">
                          Còn{" "}
                          <span className="font-normal pl-1 pr-1">
                            {" "}
                            {job.applyAcount}{" "}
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
                        <button className="w-[40px] h-[40px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                          <img src="../src/assets/images/heart.svg" alt="" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 float-end flex">
            <button className="w-[40px] h-[40px] rounded-full bg-[#F8E9EA] text-[#AB1F24]">
              1
            </button>
            <button className="w-[40px] h-[40px] rounded-full text-[#919191]">
              2
            </button>
            <button className="w-[40px] h-[40px] rounded-full text-[#919191]">
              3
            </button>
            <button className="w-[40px] h-[40px] rounded-full text-[#919191]">
              ..
            </button>
            <button className="w-[40px] h-[40px] rounded-full text-[#919191]">
              8
            </button>
            <button className="w-[40px] h-[40px] rounded-full text-[#919191]">
              9
            </button>
            <div className="flex gap-3 ml-2">
              <button className="w-[40px] h-[40px] bg-[#F4F4F4] flex justify-center items-center rounded-full">
                <img src="../src/assets/images/arrow-left.svg" alt="" />
              </button>
              <button className="w-[40px] h-[40px] bg-[#F4F4F4] flex justify-center items-center rounded-full">
                <img src="../src/assets/images/arrow-right.png" alt="" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="pt-44">
        <Footer />
      </div>
    </div>
  );
}
