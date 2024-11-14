import { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import axios from "axios";
import { useDispatch } from "react-redux";
import { deleteJobSaved } from "../../services/jobSaved.service";

export default function JobSaved() {
  const [sortCreationDate, setSortCreationDate] = useState("");
  const [jobSaved, setJobSaved] = useState([]);
  const dispatch = useDispatch();
  const fetchDataJobSaved = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/jobs-saved?_sort=jobs.createAt&_order=${sortCreationDate}`
      );
      setJobSaved(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDataJobSaved();
  }, [sortCreationDate]);

  // Xóa job đã lưu
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null); // Store the selected job ID

  const handleDeleteJobSaved = (id: any) => {
    setSelectedJobId(id); // Set the ID of the job to delete
    setIsModalOpen(true); // Open the modal
  };

  const confirmDelete = async (id: any) => {
    await dispatch(deleteJobSaved(id)); // Perform delete action
    setIsModalOpen(false); // Close modal after deletion
    setSelectedJobId(null); // Reset selected job ID
  };

  return (
    <div className="bg-[#fcfafa] min-h-screen">
      <Header />
      <hr />
      <div className="flex justify-center gap-6">
        <div className="w-[847px] h-[160px] mt-[40px]">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="font-bold text-xl text-[#000000]">
                Việc làm đã lưu
              </h1>
              <p className="text-[#505050] font-normal mt-1">
                Danh sách<b> {jobSaved.length} </b>việc làm đã lưu
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <p className="text-xs font-normal text-[#595959]">
                Sắp xếp theo :
              </p>
              <select
                name=""
                id=""
                onChange={(e) => setSortCreationDate(e.target.value)}
                value={sortCreationDate}
                className="text-sm font-bold text-[#BC2228] w-[95px]"
              >
                <option
                  className="text-sm font-bold text-[#BC2228] w-[95px]"
                  value="asc"
                >
                  Mới nhất
                </option>
                <option
                  className="text-sm font-bold text-[#BC2228] w-[95px]"
                  value="desc"
                >
                  Cũ nhất
                </option>
              </select>
            </div>
          </div>
          <hr className="mt-[24px]" />
          {jobSaved.length === 0 ? (
            <div className="text-center ">
              <img
                src="../src/assets/images/Not-search.png"
                alt=""
                className="mt-[60px] m-auto"
              />
              <p className="text-base font-normal text-[#2C2C2C] mt-[12px]">
                Bạn chưa lưu việc làm nào!
              </p>
              <div className="flex justify-center mt-[24px]">
                <button className="bg-[#AB1F24] w-[169px] h-[48px] flex justify-center items-center gap-2 rounded-md">
                  <p className="text-base text-[#FFFFFF] font-semibold">
                    Tìm việc ngay
                  </p>
                  <img src="../src/assets/images/arrow-straight.png" alt="" />
                </button>
              </div>
            </div>
          ) : (
            jobSaved.map((item: any) => {
              return (
                <div
                  key={item.id}
                  className=" border mt-[24px] rounded-md bg-[#ffffff] shadow-sm"
                >
                  <div className="flex justify-between items-center">
                    <div className="h-[160px] pt-[20px] p-4 flex items-center">
                      <div className=" mr-6">
                        <img
                          src={item.jobs.thumbnail}
                          alt=""
                          className="w-[125px] h-[125px] object-cover rounded"
                        />
                      </div>
                      <div className="flex-grow">
                        <div>
                          <p className="text-[#111111] text-lg font-bold">
                            {item.jobs.title}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {item.jobs.positionEmployee.map(
                              (position: any, index: any) => (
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
                          <div className="mt-2 flex gap-3">
                            <div className="flex gap-3 items-center">
                              <img
                                src="../src/assets/images/clock.jpg"
                                alt=""
                                className="w-[16px] h-[16px]"
                              />
                              <p className="text-[#3D3D3D] text-sm whitespace-nowrap">
                                Cập nhật{" "}
                                {new Date(
                                  item.jobs.updateAt
                                ).toLocaleTimeString("vi-VN", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}{" "}
                                giờ trước
                              </p>
                            </div>
                            <div className="flex gap-3 items-center">
                              <img
                                src={item.jobs.flagImage}
                                alt=""
                                className="w-[16px] h-[16px]"
                              />
                              <p className="text-[#3D3D3D] text-sm whitespace-nowrap">
                                {item.jobs.location}
                              </p>
                            </div>
                            <div className="flex gap-3 text-sm items-center">
                              <img
                                src="../src/assets/images/briefcase.png"
                                alt=""
                                className="w-[16px] h-[16px]"
                              />
                              <p className="text-[#3D3D3D] text-sm whitespace-nowrap">
                                {item.jobs.jobType}
                              </p>
                            </div>
                          </div>
                          <span className="text-[#848484] font-semibold h-[18px] flex items-center mt-2 text-sm">
                            Còn{" "}
                            <span className="font-normal pl-1 pr-1">
                              {item.jobs.applyAcount}
                            </span>{" "}
                            ngày để ứng tuyển
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="w-[238px] h-[120px] mr-5">
                      <span className="flex justify-end text-base text-[#BC2228] font-semibold">
                        {item.jobs.salaryFrom} - {item.jobs.salaryTo} man
                      </span>
                      <div className="flex justify-between items-center">
                        <div className="flex mt-14 gap-[12px] ml-3">
                          <button className="bg-[#AB1F24] font-semibold w-[120px] h-[40px] text-[#ffffff] rounded-md">
                            Ứng tuyển
                          </button>
                          <button className="w-[95px] h-[40px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M17.5 4.98335C14.725 4.70835 11.9333 4.56668 9.15 4.56668C7.5 4.56668 5.85 4.65001 4.2 4.81668L2.5 4.98335"
                                stroke="#676767"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M7.08301 4.14166L7.26634 3.04999C7.39967 2.25832 7.49967 1.66666 8.90801 1.66666H11.0913C12.4997 1.66666 12.608 2.29166 12.733 3.05832L12.9163 4.14166"
                                stroke="#676767"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M15.7087 7.61667L15.167 16.0083C15.0753 17.3167 15.0003 18.3333 12.6753 18.3333H7.32533C5.00033 18.3333 4.92533 17.3167 4.83366 16.0083L4.29199 7.61667"
                                stroke="#676767"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M8.6084 13.75H11.3834"
                                stroke="#676767"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M7.91699 10.4167H12.0837"
                                stroke="#676767"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                            <span
                              onClick={() => handleDeleteJobSaved(item.id)}
                              className="text-[#676767] font-semibold ml-1"
                            >
                              Bỏ lưu
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <div className="w-[405px] mt-[40px]">
          <h1 className="text-xl font-bold text-[#000000]">
            Có thể bạn quan tâm
          </h1>
          <div>
            <div className="mt-4 w-full h-[230px] bg-[#ffffff] rounded-md border p-5">
              <div className="flex gap-5 items-center">
                <div className="w-36">
                  <img src="../src/assets/images/Goup2-IMG.png" alt="" />
                </div>
                <div className="w-full">
                  <h1 className="font-bold text-lg w-[256px]">
                    Senior Java and zOS SW Engineers
                  </h1>
                  <button className="mt-3 w-[63px] h-[26px] bg-[#FEF3F2] text-[#B42318] rounded-2xl font-medium">
                    Senior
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
                  <p className="text-[#3D3D3D] text-sm whitespace-nowrap">
                    Thỏa thuận
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/US.svg"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] font-normal text-sm whitespace-nowrap">
                    Mỹ
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/briefcase.png"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] font-normal whitespace-nowrap text-sm">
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
            <div className="mt-4 w-full h-[230px] bg-[#ffffff] rounded-md border p-5">
              <div className="flex gap-5 items-center">
                <div className="w-36">
                  <img src="../src/assets/images/Goup2-IMG.png" alt="" />
                </div>
                <div className="w-full">
                  <h1 className="font-bold text-lg w-[256px]">
                    Senior Java and zOS SW Engineers
                  </h1>
                  <button className="mt-3 w-[63px] h-[26px] bg-[#FEF3F2] text-[#B42318] rounded-2xl font-medium">
                    Senior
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
                  <p className="text-[#3D3D3D] text-sm whitespace-nowrap">
                    Thỏa thuận
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/US.svg"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] font-normal text-sm whitespace-nowrap">
                    Mỹ
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/briefcase.png"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] font-normal whitespace-nowrap text-sm">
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
            <div className="mt-4 w-full h-[230px] bg-[#ffffff] rounded-md border p-5">
              <div className="flex gap-5 items-center">
                <div className="w-36">
                  <img src="../src/assets/images/Goup2-IMG.png" alt="" />
                </div>
                <div className="w-full">
                  <h1 className="font-bold text-lg w-[256px]">
                    Senior Java and zOS SW Engineers
                  </h1>
                  <button className="mt-3 w-[63px] h-[26px] bg-[#FEF3F2] text-[#B42318] rounded-2xl font-medium">
                    Senior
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
                  <p className="text-[#3D3D3D] text-sm whitespace-nowrap">
                    Thỏa thuận
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/US.svg"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] font-normal text-sm whitespace-nowrap">
                    Mỹ
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <img
                    src="../src/assets/images/briefcase.png"
                    alt=""
                    className="w-6 h-6"
                  />
                  <p className="text-[#3D3D3D] font-normal whitespace-nowrap text-sm">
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
      <div className="mt-[90px]">
        <Footer />
      </div>

      {/* Modal xóa job */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-4 rounded-lg shadow-lg">
            <p className="text-gray-700 mb-4">
              Bạn có muốn xóa công việc này không?
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Hủy
              </button>
              <button
                onClick={() => confirmDelete(selectedJobId)}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
