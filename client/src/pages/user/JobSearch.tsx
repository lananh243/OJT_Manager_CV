import { ChangeEvent, useEffect, useState } from "react";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useDispatch, useSelector } from "react-redux";
import {
  addToJobSaved,
  getJobSavedById,
} from "../../services/jobSaved.service";
import { Input, message, Select } from "antd";
import { Job } from "src/interface/job/job";
import { functionOfJob } from "@/api/jobApi";
import { addToApply } from "@/services/interviewBooking.service";
import { getAllCandidateCv } from "@/services/cv.service";
import { useNavigate } from "react-router-dom";

export default function JobSearch() {
  const [allJob, setAllJob] = useState<Job[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterByAddress, setFilterByAddress] = useState("");
  const [filterByProfession, setFilterByProfession] = useState("");
  const [sortCreationDate, setSortCreationDate] = useState("");
  const dispatch = useDispatch();
  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const jobSaved = useSelector((state: any) => state.jobSaved.jobSaved);
  const profileCandidateCv = useSelector(
    (state: any) => state.profileCv.profileCvs
  );

  console.log("111111111111", allJob);

  useEffect(() => {
    dispatch(getAllCandidateCv());
  }, [dispatch]);
  console.log("profile", profileCandidateCv);

  const interviewBookingJob = useSelector(
    (state: any) => state.interviewBooking.interviewBooking
  );
  useEffect(() => {
    dispatch(getJobSavedById());
  }, [dispatch]);

  const handleAddJobToSave = async (job: Job) => {
    const existJob = jobSaved.find((item: any) => item?.jobs.id === job.id);
    console.log("existJob; ", existJob);

    if (!existJob) {
      const newJobSaved = {
        idUser: userData.id,
        jobs: { ...job },
      };

      try {
        await dispatch(addToJobSaved(newJobSaved));
        message.success("Lưu công việc thành công !!");
      } catch (error) {
        console.log(error);
      }
    } else {
      message.warning("Công việc đã tồn tại trong mục lưu !!");
    }
  };

  const handleAddJobToApply = async (booking: any) => {
    if (!profileCandidateCv || profileCandidateCv.length === 0) {
      message.warning("Vui lòng tải CV lên trước khi ứng tuyển công việc!");
      return;
    }

    const pendingCv = profileCandidateCv.some(
      (cv: any) => cv.status === "pending"
    );
    if (pendingCv) {
      message.warning(
        "Vui lòng chờ CV được duyệt trước khi ứng tuyển công việc!"
      );
      return;
    }
    const exisJobAndBooking = interviewBookingJob.find(
      (item: any) => item.job.id === booking.id
    );
    console.log(exisJobAndBooking);
    if (!exisJobAndBooking) {
      const newInterviewBooking = {
        idUser: userData.id,
        job: { ...booking },
        status: "pending",
        createAt: "",
        note: "",
        type: "",
        meetingLink: "",
        meetingStartTime: "",
        meetingEndTime: "",
        doneAt: "",
        cancelAt: "",
        cancelReson: "",
        awaitUntilInterviewDatAt: "",
      };
      try {
        await dispatch(addToApply(newInterviewBooking));
        message.success("Ứng tuyển công việc thành công !!");
      } catch (error) {
        console.log(error);
      }
    } else {
      message.warning("Công việc đã tồn tại trong mục ứng tuyển !!");
    }
  };

  const fetchDataJob = async () => {
    try {
      const locationFilter = filterByAddress
        ? `&address=${filterByAddress}`
        : "";

      const professionFilter = filterByProfession
        ? `&profession=${filterByProfession}`
        : "";
      const response = await functionOfJob(
        locationFilter,
        professionFilter,
        searchTerm,
        sortCreationDate
      );
      setAllJob(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDataJob();
  }, [filterByProfession, sortCreationDate, filterByAddress, searchTerm]);

  const handleSearchValue = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSearchClick = () => {
    setSearchTerm(inputValue);
  };

  const [viewMode, setViewMode] = useState("listView");
  // lấy những địa điểm không trùng nhau ra
  const uniqueAddress = [...new Set(allJob.map((job: any) => job.address))];

  const uniqueProfession = [
    ...new Set(allJob.map((job: any) => job.profession)),
  ];

  const navigate = useNavigate();
  const handleDetailJob = (id: number) => {
    navigate(`/job-detail/${id}`);
    window.scroll(0, 0);
  };
  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto px-[110px] py-8">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
          <div className="w-4/5 flex flex-col md:flex-row gap-4">
            <div className="relative ">
              <Input
                type="text"
                value={inputValue}
                onChange={handleSearchValue}
                className="w-[583px] h-12 pl-10 pr-4 border rounded-md"
                placeholder="Vị trí ứng tuyển"
              ></Input>
              <img
                src="../src/assets/images/search-normal.svg"
                alt="icon"
                className="absolute top-1/2 left-3 transform -translate-y-1/2 w-5 h-5"
              />
            </div>
            <div className="relative w-full ">
              <Select
                value={filterByProfession}
                className="w-[230px] h-[48px] rounded-md bg-[#FFFFFF]"
                onChange={(value) => setFilterByProfession(value)}
                options={[
                  {
                    value: "",
                    label: (
                      <div className="flex items-center">
                        <img
                          src="../src/assets/images/briefcase.svg"
                          alt="icon"
                          className=" w-[20px] h-[20px] mr-3"
                        />
                        Tất cả các ngành nghề
                      </div>
                    ),
                  },
                  ...uniqueProfession.map((profession) => ({
                    value: profession,
                    label: (
                      <div className="flex items-center">
                        <img
                          src="../src/assets/images/briefcase.svg"
                          alt="icon"
                          className=" w-[20px] h-[20px] mr-3"
                        />
                        {profession}
                      </div>
                    ),
                  })),
                ]}
              />
            </div>
            <div className="relative w-full ">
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
            onClick={handleSearchClick}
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
          <span className="text-[#BC2228] font-medium">{allJob.length}</span>{" "}
          việc làm phù hợp "
          <span className="text-[#BC2228] font-medium">
            {searchTerm || "Tất cả"}
          </span>{" "}
          "
        </p>
        <hr className="mt-6" />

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
        ) : viewMode === "listView" ? (
          <div className="w-full mt-[22px]">
            {allJob.map((job) => (
              <div
                key={job.id}
                className="flex justify-between items-center border mt-[22px] rounded-md"
              >
                <div className="h-[160px] pt-[20px] p-4 flex">
                  <div
                    className="w-[120px] mr-6"
                    onClick={() => handleDetailJob(job.id)}
                  >
                    <img
                      src={job.thumbnail}
                      alt=""
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  <div className="flex-grow">
                    <div>
                      <p className="text-[#AB1F24] text-xl font-bold">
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
                          <p className="text-[#3D3D3D]">{job.address}</p>
                        </div>
                        <div className="flex gap-3 items-center">
                          <img
                            src="../src/assets/images/briefcase.png"
                            alt=""
                            className="w-[16px] h-[16px]"
                          />
                          <p className="text-[#3D3D3D]">{job.type}</p>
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
                      <button
                        onClick={() => handleAddJobToApply(job)}
                        className="bg-[#AB1F24] font-semibold w-[120px] h-[40px] text-[#ffffff] rounded-md"
                      >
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-[24px]">
            {allJob.map((job) => (
              <div
                key={job.id}
                className="w-[405px] h-[230px] bg-[#ffffff] rounded-md border p-5"
              >
                <div className="flex gap-5">
                  <div className="w-36" onClick={() => handleDetailJob(job.id)}>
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
