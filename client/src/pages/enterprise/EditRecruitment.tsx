import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllRecruiments,
  updateRecruitment,
} from "../../services/recruitment.service";
import Header from "../../components/Header";
import MenuEnterprise from "../../components/MenuEnterprise";
import Footer from "../../components/Footer";
import { useParams } from "react-router-dom";
import { Currency } from "lucide-react";

export default function EditRecruitment() {
  const level = ["Fresher", "Junior", "Middle", "Senior"];
  const dispatch = useDispatch();
  const { id } = useParams();

  // Thêm giá trị mặc định cho `recruiment`
  const [recruiment, setRecruiment] = useState({
    title: "",
    expireAt: "",
    address: "",
    numberPeople: "",
    positionEmployee: "",
    gender: "Không yêu cầu",
    type: "Toàn thời gian",
    salaryFrom: 0,
    description: "",

    salaryTo: 0,
    rank: "",
    currency: "",
    workingTime: "",
    requirement: "",
    interest: "",
  });

  const recruimentState = useSelector((state: any) => state.jobs.jobsState);
  console.log(recruimentState);

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    dispatch(getAllRecruiments());
  }, [dispatch]);

  useEffect(() => {
    const findRecruiment = recruimentState.find((item: any) => item.id == id);
    if (findRecruiment) {
      setRecruiment(findRecruiment);
    }
  }, [id, recruimentState]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setRecruiment((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    dispatch(updateRecruitment(recruiment)); // Gửi dữ liệu `recruiment` được cập nhật
    setIsEditing(false);
  };

  return (
    <>
      <Header />

      <div className="flex">
        <MenuEnterprise />

        {/* Modal chỉnh sửa */}
        <div className="modal bg-white p-6 max-w-4xl  ">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Chỉnh sửa tin tuyển dụng
          </h2>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block w-[2500px] text-sm font-medium text-gray-700 mb-1">
                  Tiêu đề
                </label>
                <input
                  type="text"
                  name="title"
                  value={recruiment.title}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block w-[2500px] text-sm font-medium text-gray-700 mb-1">
                  Loại tiền tệ
                </label>
                <select className="border w-full h-10 rounded-lg" name="" id="">
                  <option value="">USD</option>
                  <option value="">VND</option>
                  <option value="">Man</option>
                </select>
              </div>
              <div>
                <label className="block w-[2500px] text-sm font-medium text-gray-700 mb-1">
                  Chức danh
                </label>
                <input
                  type="text"
                  name="rank"
                  value={recruiment.rank}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block w-[2500px] text-sm font-medium text-gray-700 mb-1">
                  Địa chỉ
                </label>
                <input
                  type="text"
                  name="address"
                  value={recruiment.address}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block w-[2500px] text-sm font-medium text-gray-700 mb-1">
                  Số người cần tuyển
                </label>
                <input
                  type="number"
                  min={1}
                  name="numberPeople"
                  value={recruiment.numberPeople}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block w-[2500px] text-sm font-medium text-gray-700 mb-1">
                  Kinh nghiệm
                </label>
                {level.map((items: any) => (
                  <>
                    <input
                      type="checkbox"
                      name="positionEmployee"
                      value={items}
                      onChange={handleInputChange}
                    />
                    {items}
                  </>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Giới tính
                </label>
                <select
                  name="gender"
                  value={recruiment.gender}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Không yêu cầu">Không yêu cầu</option>
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Loại hình
                </label>
                <select
                  name="type"
                  value={recruiment.type}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Toàn thời gian">Toàn thời gian</option>
                  <option value="Bán thời gian">Bán thời gian</option>
                  <option value="Thực tập">Thực tập</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Lương từ
                </label>
                <input
                  type="number"
                  name="salaryFrom"
                  value={recruiment.salaryFrom}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Lương đến
                </label>
                <input
                  type="number"
                  name="salaryTo"
                  value={recruiment.salaryTo}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Thời gian làm việc
              </label>
              <input
                type="text"
                name="workingTime"
                value={recruiment.workingTime}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block w-[2500px] text-sm font-medium text-gray-700 mb-1">
                Thời gian hết hạn
              </label>
              <input
                type="text"
                name="expireAt"
                value={recruiment.expireAt}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mô tả
              </label>
              <textarea
                name="description"
                value={recruiment.description}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Yêu cầu
              </label>
              <textarea
                name="requirement"
                value={recruiment.requirement}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quyền lợi
              </label>
              <textarea
                name="interest"
                value={recruiment.interest}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex justify-end space-x-4">
              <button
                onClick={handleSubmit}
                className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition"
              >
                Lưu thay đổi
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition"
              >
                Hủy
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
