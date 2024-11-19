import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { Upload, message } from "antd";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { User } from "../../interface/user/user";

export default function ChangeInfoCandidate() {
  const [user, setUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<Partial<User>>({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const userLogin = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    if (!userLogin) {
      navigate("/login");
    }
  }, []);

  const fetchDataUser = async () => {
    try {
      const response = await fetch("http://localhost:8080/users");
      const data = await response.json();
      setUser(data[0]);
      setFormData(data[0]);
    } catch (error) {
      console.error("Error fetching user data:", error);
      message.error("Failed to load user data. Please try again.");
    }
  };

  useEffect(() => {
    fetchDataUser();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:8080/users/${user?.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to update user information");
      }

      const updatedUser = await response.json();
      setUser(updatedUser);
      message.success("User information updated successfully!");
    } catch (error) {
      console.error("Error updating user data:", error);
      message.error("Failed to update user information. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleManageCVClick = () => {
    navigate("/manage-cv");
  };

  const handlePersonalInfoClick = () => {
    navigate("/changeinfo");
  };

  const handleManageCertificateCandidate = () => {
    navigate("/manageCandidate-certificate");
  };
  return (
    <>
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <div className="w-full lg:w-[320px] h-full border-b lg:border-r border-gray-200 p-4 lg:p-8">
          <div className="flex items-center gap-4 mb-8">
            <img src="../src/assets/images/Dropdown.png" alt="Profile" />
            <div>
              <h1 className="font-bold text-lg">{user?.userName}</h1>
              <p className="text-gray-500">{user?.email}</p>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <img src="../src/assets/icons/icon1.png" alt="Info" />
              <h1
                className="text-gray-900 font-semibold cursor-pointer"
                onClick={handlePersonalInfoClick}
              >
                Thông tin cá nhân
              </h1>
            </div>
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={handleManageCVClick}
            >
              <img src="../src/assets/icons/note-2.png" alt="CV" />
              <h1 className="text-gray-900 font-semibold">Quản lý CV</h1>
            </div>
            <div
              onClick={handleManageCertificateCandidate}
              className="flex items-center gap-3"
            >
              <img src="../src/assets/icons/award.png" alt="Schedule" />
              <h1 className="text-gray-900 font-semibold">Quản lý chứng chỉ</h1>
            </div>
            <div className="flex items-center gap-3">
              <img src="../src/assets/icons/icon3.png" alt="Schedule" />
              <h1 className="text-gray-900 font-semibold">Lịch phỏng vấn</h1>
            </div>
            <div className="flex items-center gap-3">
              <img src="../src/assets/icons/icon4.png" alt="Password" />
              <h1 className="text-gray-900 font-semibold">Đổi mật khẩu</h1>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="flex-1 bg-gray-50 p-4 lg:p-8">
          <h1 className="text-xl font-bold mb-6">Cập nhật thông tin cá nhân</h1>
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-16">
            {/* Avatar Section */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <img
                  className="w-24 h-24 lg:w-40 lg:h-40 rounded-full"
                  src={user?.avatar || "../src/assets/images/Avatar.png"}
                  alt="Avatar"
                />
                <Upload
                  className="absolute bottom-0 right-0"
                  accept="image/*"
                  beforeUpload={(file) => {
                    const isImage = file.type.startsWith("image/");
                    if (!isImage) {
                      message.error("You can only upload image files!");
                    }
                    return isImage || Upload.LIST_IGNORE;
                  }}
                  onChange={(info) => {
                    if (info.file.status === "done") {
                      message.success(
                        `${info.file.name} file uploaded successfully`
                      );
                      // Update avatar in formData
                      setFormData((prev: any) => ({
                        ...prev,
                        avatar: info.file.response.url,
                      }));
                    } else if (info.file.status === "error") {
                      message.error(`${info.file.name} file upload failed.`);
                    }
                  }}
                >
                  <img
                    className="w-6 h-6 lg:w-8 lg:h-8"
                    src="../src/assets/images/Frame 3705.png"
                    alt="Upload Icon"
                  />
                </Upload>
              </div>
              <p className="text-gray-500 text-center mt-4 text-sm lg:text-base">
                Kích thước ảnh nhỏ nhất: 200x200px, <br />
                định dạng PNG hoặc JPG
              </p>
            </div>

            {/* Info Form */}
            <div className="flex-1">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <label className="text-gray-500">Tên đăng nhập</label>
                  <div className="relative">
                    <input
                      className="border rounded-md w-full px-4 h-[44px]"
                      type="text"
                      name="userName"
                      value={formData.userName || ""}
                      onChange={handleInputChange}
                      placeholder="phuquy1232"
                    />
                    <img
                      className="absolute right-4 top-3"
                      src="../src/assets/icons/Pencil.png"
                      alt="Edit"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-gray-500">Tên</label>
                  <div className="relative">
                    <input
                      className="border rounded-md w-full px-4 h-[44px]"
                      type="text"
                      name="firstName"
                      value={formData.firstName || ""}
                      onChange={handleInputChange}
                      placeholder="Phú Quý"
                    />
                    <img
                      className="absolute right-4 top-3"
                      src="../src/assets/icons/close-circle.png"
                      alt="Clear"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-gray-500">Email</label>
                  <div className="relative">
                    <input
                      className="border rounded-md w-full px-4 h-[44px]"
                      type="email"
                      name="email"
                      value={formData.email || ""}
                      onChange={handleInputChange}
                      placeholder="phuquy1232@gmail.com"
                    />
                    <img
                      className="absolute right-4 top-3"
                      src="../src/assets/icons/Pencil.png"
                      alt="Edit"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-gray-500">Ngày sinh</label>
                  <div className="relative">
                    <input
                      className="border rounded-md w-full px-4 h-[44px]"
                      type="date"
                      name="createAt"
                      value={formData.createAt || ""}
                      onChange={handleInputChange}
                    />
                    <img
                      className="absolute right-4 top-3"
                      src="../src/assets/icons/icon3.png"
                      alt="Calendar"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-gray-500">Số điện thoại</label>
                  <div className="relative">
                    <input
                      className="border rounded-md w-full px-4 h-[44px]"
                      type="text"
                      name="phone"
                      value={formData.phone || ""}
                      onChange={handleInputChange}
                      placeholder="****304"
                    />
                    <img
                      className="absolute right-4 top-3"
                      src="../src/assets/icons/Pencil.png"
                      alt="Edit"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-gray-500">Giới tính</label>
                  <select
                    className="border rounded-md w-full h-[44px] px-4"
                    name="gender"
                    value={formData.gender || ""}
                    onChange={handleInputChange}
                  >
                    <option value="male">Nam</option>
                    <option value="female">Nữ</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-end mt-8">
            <button
              className="w-full sm:w-40 h-12 bg-gray-200 rounded-md"
              onClick={() => setFormData(user || {})}
            >
              Hủy
            </button>
            <button
              className="w-full sm:w-52 h-12 bg-red-700 text-white rounded-md"
              onClick={handleUpdate}
              disabled={isLoading}
            >
              {isLoading ? "Đang cập nhật..." : "Cập nhật"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
