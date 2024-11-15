import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import MenuBusiness from "../../components/MenuBusiness";
import Footer from "../../components/Footer";
import axios from "axios";

interface Errors {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

interface User {
  id: number;
  password: string;
}

export default function ChangePassBusiness() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [dataUser, setDataUser] = useState<User[]>([]);
  // Lấy dữ liệu user từ local
  const userJson = localStorage.getItem("user");
  const getUserLocal = userJson ? JSON.parse(userJson) : [];

  const validateForm = () => {
    const errors: Errors = {};

    if (!currentPassword) {
      errors.currentPassword = "Vui lòng nhập mật khẩu hiện tại.";
    }

    if (newPassword.length < 8) {
      errors.newPassword = "Mật khẩu mới phải có ít nhất 8 ký tự.";
    }

    if (newPassword !== confirmPassword) {
      errors.confirmPassword = "Mật khẩu xác nhận không khớp.";
    }

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // get data user từ DB
  const getDataUser = async () => {
    try {
      const response = await axios.get("http://localhost:8080/users");
      setDataUser(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDataUser();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const userInLocalStorage = getUserLocal;
    const userInDatabase = dataUser.find(
      (user: any) => user.id === userInLocalStorage.id
    );

    if (userInDatabase) {
      if (userInDatabase.password === currentPassword) {
        try {
          // Cập nhật mật khẩu mới
          await axios.put(`http://localhost:8080/users/${userInDatabase.id}`, {
            ...userInDatabase,
            password: newPassword,
          });

          alert("Mật khẩu đã được cập nhật.");
          setCurrentPassword("");
          setNewPassword("");
          setConfirmPassword("");
          setErrors({});

          // Cập nhật thông tin user trong localStorage
          const updatedUser = { ...userInLocalStorage, password: newPassword };
          localStorage.setItem("user", JSON.stringify(updatedUser));
        } catch (error) {
          console.log("Đã xảy ra lỗi khi cập nhật mật khẩu:", error);
          alert("Đã xảy ra lỗi khi cập nhật mật khẩu.");
        }
      } else {
        setErrors({ currentPassword: "Mật khẩu hiện tại không đúng." });
      }
    } else {
      alert("Không tìm thấy người dùng.");
    }
  };

  return (
    <>
      <Header />
      <div className="flex">
        {" "}
        <MenuBusiness />
        <div className="w-full">
          <div className="px-6 py-4 bg-gray-100">
            <h2 className="text-xl font-semibold text-gray-800">
              Đổi mật khẩu
            </h2>
            <form className="p-6 space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label
                  htmlFor="current-password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Mật khẩu hiện tại
                </label>
                <input
                  id="current-password"
                  type="password"
                  placeholder="********"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
                {errors.currentPassword && (
                  <p className="text-red-500 text-sm">
                    {errors.currentPassword}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="new-password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Mật khẩu mới
                </label>
                <input
                  id="new-password"
                  type="password"
                  placeholder="********"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                {errors.newPassword && (
                  <p className="text-red-500 text-sm">{errors.newPassword}</p>
                )}
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="confirm-password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Xác nhận mật khẩu mới
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  placeholder="********"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
              <div className="flex justify-end space-x-4 pt-4">
                <button
                  type="button"
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  onClick={() => {
                    setCurrentPassword("");
                    setNewPassword("");
                    setConfirmPassword("");
                    setErrors({});
                  }}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-[#B33B3B] rounded-md hover:bg-[#922F2F] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#B33B3B]"
                >
                  Cập nhật
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
