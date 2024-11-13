import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Form, Input, Modal, DatePicker, TimePicker, Select } from "antd";
import dayjs from "dayjs";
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
    company: "",
    nameCandidate: "",
    cv: "",
    date: "",
    time: "",
    meetingLink: "",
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
        company: "",
        nameCandidate: "",
        cv: "",
        date: "",
        time: "",
        meetingLink: "",
        location: "",
      });
      form.resetFields();
    } catch (error) {
      console.error("Failed to add calendar data:", error);
    }
  };

  // Cập nhật

  const handleIsUpdate = (calendar: Calendar) => {
    setIsUpdate(!isUpdate);
    setEditCalendar(calendar);
    setIsModalOpen(true);
  };
  const handleUpdate = async () => {
    const update = {
      id: editCalendar?.id,
      date: editCalendar?.date,
      time: editCalendar?.time,
      format: interview,
      cv: editCalendar?.cv,
      location: editCalendar?.location,
    };
    await dispatch(updateDataCalendar(update));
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

        <div className="bg-gray-50">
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
                  <div
                    className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
                    key={calendar.id}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        <span>
                          <img
                            src={"../src/assets/images/IMG.png"}
                            alt="icon"
                          />
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold">{calendar.title}</h3>
                        <p className="text-gray-600 text-sm">
                          {calendar.company}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <span>
                          <img
                            className="pt-1"
                            src="../src/assets/icons/profile.png"
                            alt=""
                          />
                        </span>
                        <span className="text-black ">Tên ứng viên:</span>
                        <span className="text-gray-600">
                          {calendar.nameCandidate}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <span>
                          <img
                            className="pt-1 w-8"
                            src="../src/assets/icons/profile.png"
                            alt=""
                          />
                        </span>
                        <span className="text-black w-24">CV:</span>
                        <a
                          href="#"
                          className="text-blue-600 truncate hover:underline"
                        >
                          https://meet.google.com/landing
                        </a>
                      </div>

                      <div className="flex gap-2">
                        <span>
                          <img
                            className="pt-1 "
                            src="../src/assets/icons/calendar-2.png"
                            alt=""
                          />
                        </span>
                        <span className="text-black w-24">Ngày:</span>
                        <span className="text-gray-600">{calendar.date}</span>
                      </div>
                      <div className="flex gap-2">
                        <span>
                          <img
                            className="pt-1 "
                            src="../src/assets/icons/clock.png"
                            alt=""
                          />
                        </span>
                        <span className="text-black w-24">Thời gian:</span>
                        <span className="text-gray-600">{calendar.time}</span>
                      </div>
                      <div className="flex gap-2">
                        <span>
                          <img
                            className="pt-1 w-8"
                            src="../src/assets/icons/location.png"
                            alt=""
                          />
                        </span>
                        <span className="text-black ">Địa điểm:</span>
                        <a
                          href="#"
                          className="text-blue-600 truncate hover:underline"
                        >
                          {calendar.location}
                        </a>
                      </div>
                    </div>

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
                <button className="w-10 h-10 flex items-center justify-center rounded-full bg-red-100 text-red-400 font-semibold" onClick={() => handleSelectPage(index + 1)}>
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
              <div className="flex flex-col gap-[6px]">
                <label>Ngày phỏng vấn</label>
                <DatePicker
                  className="h-11"
                  value={
                    editCalendar?.date
                      ? dayjs(editCalendar?.date, "DD/MM/YYYY")
                      : null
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

            <Form.Item
              name="time"
              // rules={[{ required: true, message: "Vui lòng chọn thời gian!" }]}
            >
              <div className="flex flex-col gap-[6px]">
                <label>Thời gian</label>
                <TimePicker
                  className="h-11"
                  value={
                    editCalendar?.time
                      ? dayjs(editCalendar?.time, "HH:mm")
                      : null
                  }
                  format="HH:mm"
                  onChange={(time) => {
                    // Update time in the form or state
                    handleChangeInput("time", time ? time.format("HH:mm") : "");
                  }}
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
              <Form.Item name="meetingLink">
                <div className="flex flex-col gap-[6px]">
                  <label>Link cuộc họp</label>
                  <Input
                    className="h-11"
                    placeholder="Link"
                    value={editCalendar?.cv}
                    onChange={(e) =>
                      handleChangeInput("meetingLink", e.target.value)
                    }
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
                    value={editCalendar?.location}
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