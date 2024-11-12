import React, { useState } from "react";
import { User } from "../../interface/user/user"; // Đảm bảo có interface User nếu bạn muốn sử dụng kiểu này
import { useNavigate } from "react-router-dom";

export default function Register() {
  // Initialize useNavigate
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  // const [firstName, setFirstName] = useState('');
  // const [lastName, setLastName] = useState('');
  // const [userName, setUserName] = useState('');
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    userName: "",
  });

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleRegister = async () => {
    setError("");
    setErrorField({
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
      userName: "",
    });

    // Kiểm tra các trường trống
    if (!email) {
      setErrorField((prev) => ({
        ...prev,
        email: "Email không được để trống",
      }));
      return;
    }
    if (!validateEmail(email)) {
      setErrorField((prev) => ({
        ...prev,
        email: "Email không đúng định dạng",
      }));
      return;
    }
    if (!password) {
      setErrorField((prev) => ({
        ...prev,
        password: "Mật khẩu không được để trống",
      }));
      return;
    }
    if (!confirmPassword) {
      setErrorField((prev) => ({
        ...prev,
        confirmPassword: "Xác nhận mật khẩu không được để trống",
      }));
      return;
    }
    if (password !== confirmPassword) {
      setErrorField((prev) => ({
        ...prev,
        confirmPassword: "Mật khẩu và xác nhận mật khẩu không khớp",
      }));
      return;
    }
    // if (!firstName) {
    //   setErrorField(prev => ({ ...prev, firstName: 'Họ không được để trống' }));
    //   return;
    // }
    // if (!lastName) {
    //   setErrorField(prev => ({ ...prev, lastName: 'Tên không được để trống' }));
    //   return;
    // }
    // if (!userName) {
    //   setErrorField(prev => ({ ...prev, userName: 'Tên người dùng không được để trống' }));
    //   return;
    // }

    // Tạo user mới
    try {
      const newUser: User = {
        email,
        password,
        status: "active", // Mặc định là active
        id: Date.now(), // Hoặc Math.floor(Math.random() * 1000000) nếu muốn ID ngẫu nhiên
        firstName: "",
        lastName: "",
        userName: "",
        gender: "",
        createAt: new Date().toISOString(), // Thời gian tạo người dùng
        updateAt: new Date().toISOString(), // Thời gian cập nhật người dùng
        avatar: "", // Đặt avatar mặc định là chuỗi rỗng hoặc URL mặc định
        address: "", // Đặt địa chỉ mặc định là chuỗi rỗng
        emailVerified: 0, // Mặc định email chưa xác nhận
        phone: "", // Đặt số điện thoại mặc định là chuỗi rỗng
        role: "user", // Hoặc giá trị phù hợp với vai trò của người dùng
        deletedAt: "", // Chưa bị xóa, để trống
        permissionList: [], // Mảng quyền truy cập rỗng
        position: "",
        age: 0,
        level: "",
        foreignLanguage: "",
        experience: "",
        idCertificate: 2,
      };

      // Gửi dữ liệu người dùng mới đến API (lưu vào DB)
      const response = await fetch("http://localhost:8080/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });

      if (response.ok) {
        // alert('Đăng ký thành công');
        navigate("/login");
        setError("");
      } else {
        setError("Đã có lỗi xảy ra, vui lòng thử lại");
      }
    } catch (error) {
      console.error("Lỗi khi gọi API:", error);
      setError("Có lỗi xảy ra, vui lòng thử lại sau");
    }
  };

  return (
    <div className="flex gap-[135px] w-[1408px]">
      <div>
        <img src="../src/assets/images/Decor.png" alt="" />

        <div className="border-none w-[481px] h-[468px] flex-col flex gap-6 ml-[120px]">
          <div>
            <img
              className="relative bottom-24 w-[138px] h-[32px]"
              src="../src/assets/images/Logo.png"
              alt=""
            />
            <h1 className="font-bold text-[32px]">Đăng ký</h1>
            <p>Cùng phát triển con đường sự nghiệp với Rikkei Jobs</p>
          </div>
          <div className="flex flex-col">
            <p>Email</p>
            <input
              className="border border-gray-400 rounded-[8px] h-[35px]"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errorField.email && (
              <p className="text-red-500">{errorField.email}</p>
            )}
          </div>
          <div className="flex flex-col">
            <p>Mật khẩu</p>
            <input
              className="border border-gray-400 rounded-[8px] h-[35px] p-2"
              type="password"
              placeholder="***********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errorField.password && (
              <p className="text-red-500">{errorField.password}</p>
            )}
          </div>
          <div className="flex flex-col">
            <p>Xác nhận mật khẩu</p>
            <input
              className="border border-gray-400 rounded-[8px] h-[35px] p-2"
              type="password"
              placeholder="***********"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            {errorField.confirmPassword && (
              <p className="text-red-500">{errorField.confirmPassword}</p>
            )}
          </div>
          {/* <div className="flex flex-col">
            <p>Họ</p>
            <input
              className="border border-gray-400 rounded-[8px] h-[35px]"
              type="text"
              placeholder="Họ của bạn"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            {errorField.firstName && <p className="text-red-500">{errorField.firstName}</p>}
          </div>
          <div className="flex flex-col">
            <p>Tên</p>
            <input
              className="border border-gray-400 rounded-[8px] h-[35px]"
              type="text"
              placeholder="Tên của bạn"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            {errorField.lastName && <p className="text-red-500">{errorField.lastName}</p>}
          </div>
          <div className="flex flex-col">
            <p>Tên người dùng</p>
            <input
              className="border border-gray-400 rounded-[8px] h-[35px]"
              type="text"
              placeholder="Tên người dùng"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
            {errorField.userName && <p className="text-red-500">{errorField.userName}</p>}
          </div> */}

          <button
            className="text-white bg-red-500 w-[481px] h-[35px] rounded-[8px]"
            onClick={handleRegister}
          >
            Đăng ký
          </button>

          {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>
      </div>
      <div>
        <img
          className="w-[704px] h-[960px]"
          src="../src/assets/images/IMG.png"
          alt=""
        />
      </div>
    </div>
  );
}
