import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleClick = (path: any) => {
    navigate(path);
    setIsDropdownOpen(false); // Close dropdown after navigation
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const isActive = (path: any) => {
    return location.pathname === path ||
      (path === "/job-options" &&
        ["/job-search", "/job-saved"].includes(location.pathname))
      ? "text-red-500"
      : "text-black";
  };

  const handleRegister=()=>{
    navigate("/register")
  };
  const handleLogin=()=>{
    navigate("login")
  }

  return (
    <div className="flex w-full justify-between pt-[20px] pb-[20px] pr-[32px] pl-[32px] relative">
      <div className="flex gap-[48px]">
        <img
          className="w-[138px] h-[32px]"
          src="../src/assets/images/Logo.png"
          alt=""
        />
        <div className="flex gap-[24px] relative">
          {/* "Việc làm" with dropdown toggle */}
          <p
            className={`text-[16px] font-semibold cursor-pointer relative ${isActive(
              "/job-options"
            )}`}
            onClick={toggleDropdown}
          >
            Việc làm
          </p>
          {/* Dropdown menu directly below "Việc làm" */}
          {isDropdownOpen && (
            <div className="absolute z-40 left-0 top-full mt-2 bg-white border shadow-md rounded-md w-[200px]">
              <p
                className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-100"
                onClick={() => handleClick("/job-search")}
              >
                <img src="../src/assets/images/search-normal.svg" alt="" /> Tìm
                kiếm việc làm
              </p>
              <p
                className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-100"
                onClick={() => handleClick("/job-saved")}
              >
                <img src="../src/assets/images/heart.svg" alt="" /> Việc làm đã
                lưu
              </p>
            </div>
          )}
          <p
            className={`text-[16px] font-semibold ${isActive("/candidate")}`}
            onClick={() => handleClick("/candidate")}
          >
            Hồ sơ & CV
          </p>
          <p
            className={`text-[16px] font-semibold ${isActive("/aboutUs")}`}
            onClick={() => handleClick("/aboutUs")}
          >
            Về chúng tôi
          </p>
          <p
            className={`text-[16px] font-semibold ${isActive("/contact")}`}
            onClick={() => handleClick("/contact")}
          >
            Liên hệ
          </p>
        </div>
      </div>
      <div className="flex w-[88px] h-[20px] gap-[10px] mr-[80px] justify-center items-center text-center">
        <img
          className="w-[20px] h-[20px]"
          src="../src/assets/images/VN.png"
          alt=""
        />
        <select name="" id="" className="border border-white">
          <option value="VN">VN</option>
          <option value="UK">UK</option>
          <option value="US">US</option>
          <option value="TQ">TQ</option>
        </select>
        <p className="text-gray-300">|</p>
        <div className="flex justify-center items-center text-center">
          <button onClick={handleRegister} className="w-[80px] h-[40px]">Đăng ký</button>
          <button onClick={handleLogin} className="bg-red-500 text-white w-[100px] h-[40px] rounded-[8px]">
            Đăng nhập
          </button>
        </div>
      </div>
    </div>
  );
}
