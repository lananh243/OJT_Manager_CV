import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getDetailJob } from "../../services/job.service";
import {
  addToJobSaved,
  getJobSavedById,
} from "../../services/jobSaved.service";
import { filterJobsByEnterprise } from "@/api/jobApi";

export default function JobDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [relatedJobs, setRelatedJobs] = useState([]);

  useEffect(() => {
    if (id) {
      dispatch(getDetailJob(Number(id)));
    }
  }, [dispatch, id]);
  const jobDetail = useSelector((state: any) => state.job.jobDetail);

  const userData = JSON.parse(localStorage.getItem("user") || "{}");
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
          companyUrl: job.companyUrl,
          status: job.status,
          thumbnail: job.thumbnail,
          flagImage: job.flagImage,
        },
      };
      await dispatch(addToJobSaved(newJobSaved));
      alert("Thêm vào yêu thích thành công");
    } else {
      alert("Đã tồn tại trong yêu thích");
    }
  };
  // Lấy công việc liên quan
  const fetchRelatedJobs = async (enterpriseId: number) => {
    try {
      const response = await filterJobsByEnterprise(enterpriseId);
      setRelatedJobs(response.data);
    } catch (error) {
      console.error("Error fetching related jobs:", error);
    }
  };

  useEffect(() => {
    if (jobDetail && jobDetail.enterprise?.id) {
      fetchRelatedJobs(jobDetail.enterprise.id);
    }
  }, [jobDetail]);

  if (!jobDetail) {
    return <p>Loading...</p>;
  }
  return (
    <div>
      <Header />
      <hr className="border-[#DDDDDD]" />
      <div className="w-[1270px] m-auto mt-[40px]">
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
        <div className="mt-[48px] flex gap-4">
          <div className="flex gap-4">
            <h1 className="text-xl text-[#B5B5B5] font-normal">Trang chủ</h1>
            <img src="../src/assets/images/Vector-right.svg" alt="" />
          </div>
          <div className="flex gap-4">
            <h1 className="text-xl text-[#B5B5B5] font-normal">Việc làm</h1>
            <img src="../src/assets/images/Vector-right.svg" alt="" />
          </div>
          <h2 className="text-xl text-gray-900 font-semibold">
            {jobDetail.title}
          </h2>
        </div>
        <div className="flex gap-6 ">
          <div className="w-[850px]">
            <div className="w-full border mt-[25px] rounded-md p-5">
              <div className="flex justify-between">
                <div className="flex items-center gap-6">
                  <div>
                    <img src={jobDetail.thumbnail} alt="" />
                  </div>
                  <div className=" h-[120px]">
                    <h1 className="text-lg font-bold mt-2">
                      {jobDetail.title}
                    </h1>
                    <div className="flex flex-wrap gap-2">
                      {jobDetail.positionEmployee.map(
                        (position: any, index: number) => (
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
                        )
                      )}
                    </div>
                    <div className="flex gap-3">
                      <img
                        src="../src/assets/images/clock.svg"
                        alt=""
                        className="mt-4"
                      />
                      <p className="text-sm text-[#848484] mt-3">
                        Hạn nộp hồ sơ :{" "}
                        {new Date(jobDetail.expireAt).toLocaleDateString(
                          "vi-VN",
                          {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="w-[165px] ">
                  <button className="flex items-center rounded-md justify-center gap-2 w-full h-[40px] bg-[#AB1F24] text-[#ffffff]">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.16689 5.26667L13.2419 2.90834C16.4169 1.85001 18.1419 3.58334 17.0919 6.75834L14.7336 13.8333C13.1502 18.5917 10.5502 18.5917 8.96689 13.8333L8.26689 11.7333L6.16689 11.0333C1.40856 9.45001 1.40856 6.85834 6.16689 5.26667Z"
                        stroke="white"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M8.4248 11.375L11.4081 8.38333"
                        stroke="white"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                    Ứng tuyển ngay
                  </button>
                  <button
                    onClick={() => handleAddJobToSave(jobDetail)}
                    className="flex items-center rounded-md justify-center gap-2 w-full h-[40px] bg-[#FFFFFF] border-2 mt-12"
                  >
                    <img src="../src/assets/images/heart.svg" alt="" />
                    Lưu tin
                  </button>
                </div>
              </div>
            </div>
            <div className="w-[220px] h-[28px] border-l-4 mt-[32px] border-[#BC2228] text-[#111111] text-center text-lg font-semibold">
              {" "}
              Chi tiết tin tuyển dụng
            </div>

            <div className=" bg-[#fff6f7] h-[284px] shadow mt-8 p-5">
              <h1 className="text-md text-[#111111] font-semibold">
                Thông tin chung
              </h1>
              <div className="flex gap-48">
                <div>
                  <div className="mt-5">
                    <div className="flex gap-[16px]">
                      <button className="w-[48px] h-[48px] bg-[#F8E9EA] flex justify-center items-center rounded-full">
                        <img
                          src="../src/assets/images/money.svg"
                          className="w-[24px] h-[24px]"
                          alt=""
                        />
                      </button>

                      <div>
                        <p className="text-[3D3D3D] text-sm">Mức lương</p>
                        <p className="text-[3D3D3D] text-lg font-semibold">
                          {jobDetail.salaryFrom} - {jobDetail.salaryTo} man
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flex gap-[16px]">
                      <button className="w-[48px] h-[48px] bg-[#F8E9EA] flex justify-center items-center rounded-full">
                        <img
                          src="../src/assets/images/briefcase.png"
                          className="w-[24px] h-[24px]"
                          alt=""
                        />
                      </button>

                      <div>
                        <p className="text-[3D3D3D] text-sm">
                          Hình thức làm việc
                        </p>
                        <p className="text-[3D3D3D] text-lg font-semibold">
                          {jobDetail.type}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flex gap-[16px]">
                      <button className="w-[48px] h-[48px] bg-[#F8E9EA] flex justify-center items-center rounded-full">
                        <img
                          src="../src/assets/images/money.svg"
                          className="w-[24px] h-[24px]"
                          alt=""
                        />
                      </button>

                      <div>
                        <p className="text-[3D3D3D] text-sm">Giới tính</p>
                        <p className="text-[3D3D3D] text-lg font-semibold">
                          {jobDetail.gender}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="mt-5">
                    <div className="flex gap-[16px]">
                      <button className="w-[48px] h-[48px] bg-[#F8E9EA] flex justify-center items-center rounded-full">
                        <img
                          src="../src/assets/images/profile-2user.png"
                          className="w-[24px] h-[24px]"
                          alt=""
                        />
                      </button>

                      <div>
                        <p className="text-[3D3D3D] text-sm">Số lượng tuyển</p>
                        <p className="text-[3D3D3D] text-lg font-semibold">
                          {jobDetail.totalCandidate} người
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flex gap-[16px]">
                      <button className="w-[48px] h-[48px] bg-[#F8E9EA] flex justify-center items-center rounded-full">
                        <img
                          src="../src/assets/images/medal-star.png"
                          className="w-[24px] h-[24px]"
                          alt=""
                        />
                      </button>

                      <div>
                        <p className="text-[3D3D3D] text-sm">Cấp bậc</p>
                        <p className="text-[3D3D3D] text-lg font-semibold">
                          {jobDetail.rank}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flex gap-[16px]">
                      <button className="w-[48px] h-[48px] bg-[#F8E9EA] flex justify-center items-center rounded-full">
                        <img
                          src="../src/assets/images/award.png"
                          className="w-[24px] h-[24px]"
                          alt=""
                        />
                      </button>

                      <div>
                        <p className="text-[3D3D3D] text-sm">Kinh nghiệm</p>
                        <p className="text-[3D3D3D] text-lg font-semibold">
                          {jobDetail.experion}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-[26px]">
              <h1 className=" font-semibold text-[#111111]">Mô tả công việc</h1>
              <ul className="list-disc pl-7 mt-4">
                <li className="mb-2 text-base">
                  Tham gia phát triển dự án Back-end và Front-end
                </li>
                <li className="mb-2">
                  Tham gia việc review code, hỗ trợ các thành viên trong nhóm.
                </li>
                <li className="mb-2">
                  Thực hiện các công việc theo sự phân công của Trưởng nhóm/Quản
                  lý dự án, phối hợp giữa các nhóm để phát triển dự án.
                </li>
              </ul>
            </div>

            <div className="mt-[26px]">
              <h1 className=" font-semibold text-[#111111]">
                Yêu cầu ứng viên
              </h1>
              <ul className="list-disc pl-7 mt-4">
                <li className="mb-2 text-base">
                  Có kinh nghiệm làm việc với Java tối thiểu 3 năm.
                </li>
                <li className="mb-2">
                  Thành thạo trong việc sử dụng các framework web Java như
                  Spring MVC, Spring Boot hoặc Hibernate.
                </li>
                <li className="mb-2">
                  Hiểu biết về thiết kế ứng dụng, công nghệ microservice.
                </li>
                <li className="mb-2">
                  Có kiến thức vững về HTML, CSS và JavaScript.
                </li>
                <li className="mb-2">
                  Có kinh nghiệm làm việc với hệ thống message queue (ActiveMQ,
                  Kafka..) để xử lý các thư hàng đợi.
                </li>
                <li className="mb-2">
                  Có kinh nghiệm làm việc với hệ quản trị cơ sở dữ liệu quan hệ
                  RDBMS(SQL server, PostgreSQL) và NoSQL(Cassandra, mongodb..)
                </li>
                <li className="mb-2">Có kiến thức và kinh nghiệm với Linux.</li>
                <li className="mb-2">
                  Hiểu biết về thiết kế ứng dụng, công nghệ microservice.
                </li>
                <li className="mb-2">
                  Có khả năng làm việc độc lập và làm việc nhóm tốt.
                </li>
              </ul>
            </div>

            <div className="mt-[26px]">
              <h1 className=" font-semibold text-[#111111]">Quyền lợi</h1>
              <ul className="list-disc pl-7 mt-4">
                <li className="mb-2 text-base">
                  Lương: UPTO 40.000.000 VNĐ/tháng
                </li>
                <li className="mb-2">Tối thiểu 13 tháng lương/năm.</li>
                <li className="mb-2">Xét tăng lương 1- 2 lần/năm.</li>
                <li className="mb-2">
                  Thưởng: Thưởng Tết, thưởng ngày lễ, thưởng giới thiệu nhân
                  sự...
                </li>
                <li className="mb-2">
                  Văn phòng làm việc chuyên nghiệp hạng A.
                </li>
                <li className="mb-2">
                  Môi trường làm việc thân thiện và có tính tương hỗ cao, ổn
                  định lâu dài.
                </li>
                <li className="mb-2">
                  Có nhiều cơ hội được đào tạo, làm việc nâng cao trình độ và cơ
                  hội thăng tiến.
                </li>
                <li className="mb-2">
                  Có nhiều hoạt động bổ trợ tinh thần, du lịch...
                </li>
                <li className="mb-2">Có cơ hội làm việc tại nước ngoài.</li>
              </ul>
            </div>

            <div className="mt-[26px]">
              <h1 className=" font-semibold text-[#111111]">Địa điểm</h1>
              <ul className="list-disc pl-7 mt-4">
                <li className="mb-2 text-base">
                  Nhật Bản: Tokyo, Nagoya, Osaka
                </li>
              </ul>
            </div>

            <div className="mt-[26px]">
              <h1 className=" font-semibold text-[#111111]">
                Thời gian làm việc
              </h1>
              <ul className="list-disc pl-7 mt-4">
                <li className="mb-2 text-base">
                  Thứ 2 - Thứ 6 (từ 08:00 đến 17:30)
                </li>
              </ul>
            </div>

            <div className="mt-[26px]">
              <h1 className=" font-semibold text-[#111111]">
                Cách thức ứng tuyển
              </h1>
              <ul className="list-disc pl-7 mt-4">
                <li className="mb-2 text-base">
                  Ứng viên nộp hồ sơ trực tuyến bằng cách bấm{" "}
                  <b>Ứng tuyển ngay</b> dưới đây.
                </li>
                <li className="mb-2 text-base">Hạn nộp hồ sơ: 05/10/2024</li>
              </ul>
            </div>
            <div className="mt-[35px]">
              <div className="flex gap-5">
                <button className="flex items-center rounded-md justify-center gap-2 h-[40px] bg-[#AB1F24] w-[165px] text-[#ffffff]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.16689 5.26667L13.2419 2.90834C16.4169 1.85001 18.1419 3.58334 17.0919 6.75834L14.7336 13.8333C13.1502 18.5917 10.5502 18.5917 8.96689 13.8333L8.26689 11.7333L6.16689 11.0333C1.40856 9.45001 1.40856 6.85834 6.16689 5.26667Z"
                      stroke="white"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M8.4248 11.375L11.4081 8.38333"
                      stroke="white"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  Ứng tuyển ngay
                </button>
                <button className="flex items-center rounded-md justify-center gap-2 w-[165px] h-[40px] bg-[#FFFFFF] border-2">
                  <img src="../src/assets/images/heart.svg" alt="" />
                  Lưu tin
                </button>
              </div>
            </div>
          </div>
          <div>
            <h1 className="text-xl font-semibold">Việc làm liên quan</h1>
            {relatedJobs.length > 0 ? (
              <div>
                {relatedJobs.map((job: any) => (
                  <div className="mt-[24px] w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5">
                    <div className="flex gap-5 ">
                      <div className="w-36">
                        <img src={job.thumbnail} alt="" />
                      </div>
                      <div className="w-full">
                        <h1 className="font-semibold text-lg w-[256px]">
                          {job.title}
                        </h1>
                        <div className="flex flex-wrap gap-2">
                          {job.positionEmployee.map(
                            (position: any, index: number) => (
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
                            )
                          )}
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
                      <span className=" text-[#848484] font-normal text-sm whitespace-nowrap">
                        Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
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
            ) : (
              <p>Không có công việc liên quan.</p>
            )}

            <div className="mt-[24px] w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5">
              <div className="flex gap-5 ">
                <div className="w-36">
                  <img src="../src/assets/images/Group3-IMG.png" alt="" />
                </div>
                <div className="w-full">
                  <h1 className="font-semibold text-lg w-[256px]">
                    Business Analyst (Global Market)
                  </h1>
                  <div className="flex gap-3 w-[256px]">
                    <button className="w-[70px] h-[26px]  bg-[#ECFDF3] text-[#027A48] rounded-2xl mt-3 font-medium">
                      Fresher
                    </button>
                    <button className="w-[62px] bg-[#EEF4FF] h-[26px] text-[#6941C6] rounded-2xl mt-3 font-medium">
                      Junior
                    </button>
                    <button className="w-[66px] bg-[#FFF6ED] h-[26px] text-[#C4320A] rounded-2xl mt-3 font-medium">
                      Middle
                    </button>
                    <button className="w-[27px] bg-[#DDDDDD] h-[26px] text-[#676767] rounded-full mt-3 font-medium">
                      +1
                    </button>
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
                  <p className="text-[#3D3D3D] whitespace-nowrap">35 triệu</p>
                </div>
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/VN.svg"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                    Hà Nội
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/briefcase.png"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                    Toàn thời gian
                  </p>
                </div>
              </div>
              <div className="pt-4 flex justify-between">
                <span className=" text-[#848484] font-normal text-sm whitespace-nowrap">
                  Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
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
            <div className="mt-[24px] w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5">
              <div className="flex gap-5 ">
                <div className="w-36">
                  <img src="../src/assets/images/Group1-IMG.jpg" alt="" />
                </div>
                <div className="w-full">
                  <h1 className="font-semibold text-lg w-[256px]">
                    Senior .NET (Rikkei Huế)
                  </h1>
                  <button className="w-[62px] bg-[#EEF4FF] h-[26px] text-[#6941C6] rounded-2xl mt-3 font-medium">
                    Junior
                  </button>
                </div>
              </div>
              <div className="flex gap-5 pt-4">
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/money.svg"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] whitespace-nowrap">Thỏa thuận</p>
                </div>
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/VN.svg"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                    Huế
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/briefcase.png"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                    Toàn thời gian
                  </p>
                </div>
              </div>
              <div className="pt-4 flex justify-between">
                <span className=" text-[#848484] font-normal text-sm whitespace-nowrap">
                  Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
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
          </div>
        </div>
      </div>
      <div className="mt-[80px]">
        <Footer />
      </div>
    </div>
  );
}
