import React, { useState } from "react";
import { useNavigate, useLocation, NavLink, Link } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const userLocal = localStorage.getItem("user");

  const userData = userLocal ? JSON.parse(userLocal) : null;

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

  return (
    <div className="flex w-full sticky top-0 justify-between pt-[20px] pb-[20px] pr-[32px] pl-[32px] z-20 bg-white">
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
                onClick={() => handleClick(`/job-saved/${userData.id}`)}
              >
                <img src="../src/assets/images/heart.svg" alt="" /> Việc làm đã
                lưu
              </p>
            </div>
          )}
          <NavLink
            className={`text-[16px] font-semibold ${isActive("/candidate")}`}
            to={"/candidate"}
          >
            Hồ sơ & CV
          </NavLink>
          <NavLink
            className={`text-[16px] font-semibold ${isActive("/aboutUs")}`}
            to={"/aboutUs"}
          >
            Về chúng tôi
          </NavLink>
          <NavLink
            className={`text-[16px] font-semibold ${isActive("/contact")}`}
            to="/contact"
          >
            Liên hệ
          </NavLink>
        </div>
      </div>
      <div className="flex w-[88px] h-[20px] gap-[10px] mr-[110px] justify-center items-center ">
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
        {userData ? (
          <div className="flex items-center gap-4">
            {/* Hiển thị avatar và tên */}
            <img
              className="w-[40px] h-[40px] rounded-full"
              src={userData.avatar || "/assets/images/default-avatar.png"}
              alt="Avatar"
            />
            <p className="text-[14px] font-semibold">
              {userData.userName || "Anonymous"}
            </p>
          </div>
        ) : (
          <>
            <div className="flex justify-center items-center text-center">
              <Link to="/register">
                <button className="w-[80px] text-[14px] h-[40px] text-[#848484]">
                  Đăng ký
                </button>
              </Link>
              <Link to="/login">
                <button className="bg-[#AB1F24] text-[14px] text-white w-[100px] h-[40px] rounded-[8px]">
                  Đăng nhập
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
