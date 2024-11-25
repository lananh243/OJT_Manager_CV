import { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { useDispatch, useSelector } from "react-redux";

import { useParams } from "react-router-dom";
import { deleteJobSaved, getJobSavedById } from "@/services/jobSaved.service";
import { message, Modal } from "antd";
import { addToApply } from "@/services/interviewBooking.service";

export default function JobSaved() {
  const [sortCreationDate, setSortCreationDate] = useState("");
  const { id } = useParams();
  const dispatch = useDispatch();

  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const listJobSaveById = useSelector((state: any) => state.jobSaved.jobSaved);
  const interviewBookingJob = useSelector(
    (state: any) => state.interviewBooking.interviewBooking
  );

  useEffect(() => {
    if (id) {
      dispatch(getJobSavedById(Number(id)));
    }
  }, [dispatch, id]);

  // Xóa job đã lưu
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null); // Lưu ID công việc được chọn

  const showModal = (id: number) => {
    setSelectedId(id); // Lưu ID công việc vào state
    setIsModalOpen(true); // Mở modal
  };

  const handleOk = () => {
    if (selectedId !== null) {
      dispatch(deleteJobSaved(selectedId)); // Gửi action xóa công việc
    }
    setIsModalOpen(false); // Đóng modal sau khi xóa
  };

  const handleCancel = () => {
    setIsModalOpen(false); // Đóng modal khi nhấn "Hủy"
    setSelectedId(null); // Xóa ID công việc đã chọn
  };

  // Ứng tuyển
  const handleAddJobToApply = async (booking: any) => {
    const exisJobAndBooking = interviewBookingJob.find(
      (item: any) => item.job.id === booking.id
    );

    console.log("booking job saved: ", booking);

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

  return (
    <div className="bg-[#fcfafa] wrapper">
      <Header />
      <hr />
      <div className="flex justify-center gap-6 main-content flex-grow">
        <div className="w-[847px] mt-[40px]">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="font-bold text-xl text-[#000000]">
                Việc làm đã lưu
              </h1>
              <p className="text-[#505050] font-normal mt-1">
                Danh sách<b> {listJobSaveById.length} </b>việc làm đã lưu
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
          {listJobSaveById.length === 0 ? (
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
            listJobSaveById.map((item: any) => {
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
                                {item.jobs.address}
                              </p>
                            </div>
                            <div className="flex gap-3 text-sm items-center">
                              <img
                                src="../src/assets/images/briefcase.png"
                                alt=""
                                className="w-[16px] h-[16px]"
                              />
                              <p className="text-[#3D3D3D] text-sm whitespace-nowrap">
                                {item.jobs.type}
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
                          <button
                            onClick={() => handleAddJobToApply(item.jobs)}
                            className="bg-[#AB1F24] font-semibold w-[120px] h-[40px] text-[#ffffff] rounded-md"
                          >
                            Ứng tuyển
                          </button>
                          <button
                            onClick={() => showModal(item.id)}
                            className="w-[95px] h-[40px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm"
                          >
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
                            <span className="text-[#676767] font-semibold ml-1">
                              Bỏ lưu
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Modal xóa công việc khỏi phần lưu */}
                      <Modal
                        title="Bỏ lưu"
                        open={isModalOpen}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        okText="Đồng ý"
                        cancelText="Hủy"
                        maskStyle={{
                          backgroundColor: "rgba(0, 0, 0, 0.3)",
                        }}
                      >
                        <p>
                          Bạn có chắc chắn muốn xóa công việc khỏi phần lưu
                          không?
                        </p>
                      </Modal>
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
      <br />
      <br />
      <br />
      <Footer />
    </div>
  );
}
