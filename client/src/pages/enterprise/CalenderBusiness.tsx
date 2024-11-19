import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Form, Input, Modal, DatePicker, TimePicker, Select } from "antd";
import dayjs from "dayjs";
// Import img
import LogoCompany from "../../assets/images/IMG.png";
import profileIcon from "../../assets/images/profile-2user.png";
import dateIcon from "../../assets/icons/calendar-2.png";
import clockIcon from "../../assets/images/clock.jpg";
import locationIcon from "../../assets/images/location.png";

import {
  addDataCalendar,
  deleteCalendar,
  getDataCalendar,
  updateDataCalendar,
} from "../../services/calendar.service";
import { useDispatch, useSelector } from "react-redux";
import { Calendar } from "../../interface/user/Calendar";
import MenuEnterprise from "../../components/MenuEnterprise";

export default function CalenderBusiness() {
  const [form] = Form.useForm();
  // State Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editCalendar, setEditCalendar] = useState<Calendar | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordPerPage] = useState(3);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const dispatch = useDispatch();

  // State check trạng thái update và submit
  const [isUpdate, setIsUpdate] = useState(false);
  const [interview, setInterview] = useState("Online");

  // State data input
  const [formData, setFormData] = useState({
    title: "",
    cv: "",
    date: "",
    meetingStartTime: "",
    meetingEndTime:"",
    location: "",
  });

  const handleChangeInput = (field: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
    form.setFieldsValue({ [field]: value });
  };

  // get Data
  useEffect(() => {
    dispatch(getDataCalendar());
  }, [dispatch]);

  const calendarDetail = useSelector((state: any) => state.calendar.calendar);

  // Thêm Lịch
  const handleSubmit = async () => {
    try {
      await dispatch(addDataCalendar(formData)).unwrap();
      setIsModalOpen(false);
      setFormData({
        title: "",
        cv: "",
        date: "",
        meetingStartTime: "",
        meetingEndTime:"",
        location: "",
      });
      form.resetFields();
    } catch (error) {
      console.error("Failed to add calendar data:", error);
    }
  };

  // Cập nhật

  const handleIsUpdate = (calendar: Calendar) => {
    setIsUpdate(true);
    setEditCalendar(calendar);
    setFormData({
      title: calendar.title,
      cv: calendar.cv,
      date: calendar.date,
      meetingStartTime: calendar.meetingStartTime,
      meetingEndTime:calendar.meetingEndTime,
      location: calendar.location,
    });
    setIsModalOpen(true);
  };

  const handleUpdate = async () => {
    console.log(editCalendar);

    if (editCalendar) {
      const bodyPayload = {
        id: editCalendar.id,
        title: formData.title,
        cv: formData.cv,
        date: formData.date,
        meetingStartTime: formData.meetingStartTime,
        meetingEndTime:formData.meetingEndTime,
        location: formData.location,
      };

      try {
        await dispatch(updateDataCalendar(bodyPayload)).unwrap();
        setIsModalOpen(false);
        setIsUpdate(false);
        setEditCalendar(null);
        setFormData({
          title: "",
          cv: "",
          date: "",
          meetingStartTime:"",
          meetingEndTime:"",
          location: "",
        });
        form.resetFields();
        await dispatch(getDataCalendar()); // Làm mới dữ liệu lịch sau khi cập nhật
      } catch (error) {
        console.error("Failed to update calendar data:", error);
      }
    }
  };

  // xoa

  const handleDelete = async (id: number) => {
    const confirmDelete = confirm("Bạn có muốn xóa lich này không?");
    if (confirmDelete) {
      await dispatch(deleteCalendar(id));
      await dispatch(getDataCalendar());
    }
  };

  // Ham phan trang
  const totalInterviews = calendarDetail.length;
  const totalPages = Math.ceil(totalInterviews / recordsPerPage);
  const startIndex = (currentPage - 1) * recordsPerPage;
  const endIndex = startIndex + recordsPerPage;
  const currentInterviews = calendarDetail.slice(startIndex, endIndex);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleSelectPage = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <>
      <Header />
      <div className="flex">
        <MenuEnterprise />

        <div className="bg-gray-50 w-full">
          <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between  ">
              <div>
                <h1 className="text-2xl font-semibold mb-2">
                  Quản lý lịch phỏng vấn
                </h1>
                <p className="text-gray-600 mb-8">
                  Hãy xem và theo dõi để không bỏ lỡ lịch phỏng vấn.
                </p>
              </div>
              <button
                className="bg-red-700 text-white w-32 h-10 rounded-lg "
                onClick={showModal}
              >
                Thêm lịch
              </button>
            </div>

            {/* Data Lịch */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {calendarDetail &&
                calendarDetail.length > 0 &&
                currentInterviews.map((calendar: any, index: Number) => (
                  // <div
                  //   className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
                  //   key={calendar.id}
                  // >
                  //   <div className="flex items-start gap-4 mb-4">
                  //     <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  //       <span>
                  //         <img
                  //           src={"../src/assets/images/IMG.png"}
                  //           alt="icon"
                  //         />
                  //       </span>
                  //     </div>
                  //     <div>
                  //       <h3 className="font-semibold">{calendar.title}</h3>
                  //       <p className="text-gray-600 text-sm">
                  //         {calendar.company}
                  //       </p>
                  //     </div>
                  //   </div>

                  //   <div className="space-y-3">
                  //     <div className="flex gap-2">
                  //       <span>
                  //         <img src={Profile} alt="icon" />
                  //       </span>
                  //       <span className="text-black ">Tên ứng viên:</span>
                  //       <span className="text-gray-600">Đỗ Phú Quý</span>
                  //     </div>
                  //     <div className="flex gap-2">
                  //       <span>
                  //         <img className="" src={Profile} alt="icon" />
                  //       </span>
                  //       <span className="text-black w-24">CV:</span>
                  //       <a
                  //         href="#"
                  //         className="text-blue-600 truncate hover:underline"
                  //       >
                  //         {calendar.cv}
                  //       </a>
                  //     </div>

                  //     <div className="flex gap-2">
                  //       <span>
                  //         <img
                  //           className="pt-1 "
                  //           src="../src/assets/icons/calendar-2.png"
                  //           alt=""
                  //         />
                  //       </span>
                  //       <span className="text-black w-24">Ngày:</span>
                  //       <span className="text-gray-600">{calendar.date}</span>
                  //     </div>
                  //     <div className="flex gap-2">
                  //       <span>
                  //         <img
                  //           className="pt-1 "
                  //           src="../src/assets/icons/clock.png"
                  //           alt=""
                  //         />
                  //       </span>
                  //       <span className="text-black w-24">Thời gian:</span>
                  //       <span className="text-gray-600">{calendar.time}</span>
                  //     </div>
                  //     <div className="flex gap-2">
                  //       <span>
                  //         <img
                  //           className="pt-1 w-8"
                  //           src="../src/assets/icons/location.png"
                  //           alt=""
                  //         />
                  //       </span>
                  //       <span className="text-black ">Địa điểm:</span>
                  //       <a
                  //         href="#"
                  //         className="text-blue-600 truncate hover:underline"
                  //       >
                  //         {calendar.location}
                  //       </a>
                  //     </div>
                  //   </div>

                  //   <div className="flex gap-4 mt-6">
                  //     <button
                  //       className="flex-1 bg-red-700 text-white py-2 px-4 w-[162px] rounded hover:bg-red-800"
                  //       onClick={() => handleIsUpdate(calendar)}
                  //     >
                  //       Chỉnh sửa
                  //     </button>
                  //     <button
                  //       onClick={() => handleDelete(calendar.id)}
                  //       className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded hover:bg-gray-200"
                  //     >
                  //       Xóa
                  //     </button>
                  //   </div>
                  // </div>

                  <div
                    key={calendar.id}
                    className="bg-[#FFFFFF] w-[282px] rounded-lg p-5"
                  >
                    {/* Phan dau */}
                    <div
                      className="flex items-start gap-3 h-[68px]"
                      style={{ borderBottom: "1px solid #DDDDDD" }}
                    >
                      <div className="h-[52px] w-[52px]">
                        <img
                          src={LogoCompany}
                          alt="logo"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div>
                        <h3 className="text-[#000000] font-semibold text-base">
                          Front-end Developer
                        </h3>
                        <p className="text-[#676767] font-normal text-xs">
                          Công ty Cổ phần Rikkeisoft
                        </p>
                      </div>
                    </div>

                    {/* Phan body */}
                    <div className="mt-4 flex flex-col gap-2 items-start">
                      {/* Ten ung vien */}
                      <div className="flex items-center">
                        <div className="w-4 h-4">
                          <img
                            src={profileIcon}
                            alt="icon"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="text-[#2D2C2C] font-semibold text-sm ml-[2px]">
                          Tên ứng viên:
                        </div>
                        <div className="text-[#3D3D3D] font-normal text-sm ml-3">
                          Đỗ Phú Quý
                        </div>
                      </div>

                      {/* CV */}
                      <div className="flex items-center">
                        <div className="w-4 h-4">
                          <img
                            src={profileIcon}
                            alt="icon"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="text-[#2D2C2C] font-semibold text-sm ml-[2px]">
                          CV:
                        </div>
                        <div className="text-[#3D3D3D] font-normal text-sm ml-3 truncate overflow-hidden whitespace-nowrap w-44">
                          {calendar.meetingLink}
                        </div>
                      </div>
                      
                      {/* Date */}
                      <div className="flex items-center">
                        <div className="w-4 h-4">
                          <img
                            src={dateIcon}
                            alt="icon"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="text-[#2D2C2C] font-semibold text-sm ml-[2px]">
                          Ngày:
                        </div>
                        <div className="text-[#3D3D3D] font-normal text-sm ml-3">
                          {calendar.date}
                        </div>
                      </div>

                      {/* Time */}
                      {/* <div className="flex items-center">
                        <div className="w-4 h-4">
                          <img
                            src={clockIcon}
                            alt="icon"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="text-[#2D2C2C] font-semibold text-sm ml-[2px]">
                          Thời gian:
                        </div>
                        <div className="text-[#3D3D3D] font-normal text-sm ml-3">
                          {calendar.time}
                        </div>
                      </div> */}

                      {/* Location */}
                      <div className="flex items-center">
                        <div className="w-4 h-4">
                          <img
                            src={locationIcon}
                            alt="icon"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="text-[#2D2C2C] font-semibold text-sm ml-[2px]">
                          Location:
                        </div>
                        <div className="text-[#3D3D3D] font-normal text-sm ml-3 truncate overflow-hidden whitespace-nowrap w-36">
                          {calendar.location}
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex gap-4 mt-6">
                      <button
                        className="flex-1 bg-red-700 text-white py-2 px-4 w-[162px] rounded hover:bg-red-800"
                        onClick={() => handleIsUpdate(calendar)}
                      >
                        Chỉnh sửa
                      </button>
                      <button
                        onClick={() => handleDelete(calendar.id)}
                        className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded hover:bg-gray-200"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
          {/* phan trang */}
          <div className="flex items-center justify-center min-h-screen pb-[850px] ml-[600px] ">
            <div className="flex items-center space-x-2">
              {[...Array(totalPages)].map((_, index) => (
                <button
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-red-100 text-red-400 font-semibold"
                  onClick={() => handleSelectPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}

              {/* <!-- Previous arrow button --> */}
              <button
                className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 bg-gray-200  text-xl cursor-pointer"
                onClick={handlePrevPage}
                disabled={currentPage === 1}
              >
                &lt;
              </button>

              {/* <!-- Next arrow button --> */}
              <button
                className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 bg-gray-200  text-xl cursor-pointer"
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
              >
                &gt;
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />

      {/* Modal */}
      <Modal
        title="Lịch phỏng vấn"
        open={isModalOpen}
        footer={false}
        onCancel={handleCancel}
        width={640}
      >
        <Form
          form={form}
          onFinish={isUpdate ? () => handleUpdate() : () => handleSubmit()}
        >
          <div className="flex flex-col gap-5 mt-6">
            {/* Ngày phỏng vấn */}
            <Form.Item
              name="date"
              // rules={[
              //   { required: true, message: "Vui lòng chọn ngày phỏng vấn!" },
              // ]}
            >
              {/* Ten cong ty */}
             
              <div className="flex flex-col gap-[6px]">
                <label>Ngày phỏng vấn</label>
                <DatePicker
                  className="h-11"
                  value={
                    formData.date ? dayjs(formData.date, "DD/MM/YYYY") : null
                  }
                  format="DD/MM/YYYY"
                  onChange={(date) =>
                    handleChangeInput(
                      "date",
                      date ? date.format("DD/MM/YYYY") : ""
                    )
                  }
                />
              </div>
            </Form.Item>
{/*  */}
            <Form.Item
              name="meetingStartTime"
              // rules={[{ required: true, message: "Vui lòng chọn thời gian!" }]}
            >
              <div className="flex flex-col gap-[6px]">
                <label>Thời gian bắt đầu</label>
                <TimePicker
                  className="h-11"
                  value={formData.meetingStartTime ? dayjs(formData.meetingStartTime, "HH:mm") : null}
                  format="HH:mm"
                  onChange={(meetingStartTime) =>
                    handleChangeInput("time", meetingStartTime ? meetingStartTime.format("HH:mm") : "")
                  }
                />
              </div>
            </Form.Item>
{/*  */}
<Form.Item
              name="meetingEndTime"
              // rules={[{ required: true, message: "Vui lòng chọn thời gian!" }]}
            >
              <div className="flex flex-col gap-[6px]">
                <label>Thời gian kết thúc</label>
                <TimePicker
                  className="h-11"
                  value={formData.meetingEndTime ? dayjs(formData.meetingEndTime, "HH:mm") : null}
                  format="HH:mm"
                  onChange={(meetingEndTime) =>
                    handleChangeInput("time", meetingEndTime ? meetingEndTime.format("HH:mm") : "")
                  }
                />
              </div>
            </Form.Item>
            {/* Cách thức phỏng vấn */}
            <Form.Item
              name="interviewMethod"
              // rules={[
              //   {
              //     required: true,
              //     message: "Vui lòng chọn cách thức phỏng vấn!",
              //   },
              // ]}
            >
              <div className="flex flex-col gap-[6px]">
                <label>Cách thức phỏng vấn</label>
                <Select
                  value={interview}
                  onChange={(value) => setInterview(value)}
                  className="h-11"
                  options={[
                    { value: "Online", label: "Online" },
                    { value: "Offline", label: "Offline" },
                  ]}
                />
              </div>
            </Form.Item>

            {interview === "Online" ? (
              <Form.Item name="cv">
                <div className="flex flex-col gap-[6px]">
                  <label>Link cuộc họp</label>
                  <Input
                    className="h-11"
                    placeholder="Link"
                    value={formData.cv}
                    onChange={(e) => handleChangeInput("cv", e.target.value)}
                  />
                </div>
              </Form.Item>
            ) : (
              <Form.Item name="address">
                <div className="flex flex-col gap-[6px]">
                  <label>Địa điểm</label>
                  <Input
                    className="h-11"
                    placeholder="Address"
                    value={formData?.location}
                    onChange={(e) =>
                      handleChangeInput("location", e.target.value)
                    }
                  />
                </div>
              </Form.Item>
            )}
          </div>

          <div className="flex items-center justify-between w-full gap-4 mt-6">
            <button
              className="border h-11 bg-[#F4F4F4] rounded-lg w-[248px] font-semibold text-base"
              style={{ border: "1px solid #F4F4F4" }}
              onClick={handleCancel}
            >
              Hủy
            </button>

            <button
              type="submit"
              className="h-11 bg-[#AB1F24] text-white rounded-lg flex-1"
            >
              {isUpdate ? "Cập nhật" : "Thêm lịch"}
            </button>
          </div>
        </Form>
      </Modal>
    </>
  );
}
