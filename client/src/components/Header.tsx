import { Modal } from "antd";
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

  const [isOpen, setIsOpen] = useState(false);
  // Đăng xuất
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    localStorage.removeItem("user"); // Xóa thông tin user khỏi localStorage
    setIsModalOpen(false);
    navigate("/login"); // Điều hướng tới trang đăng nhập
  };

  const handleCancel = () => {
    setIsModalOpen(false); // Đóng modal khi nhấn "Hủy"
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
        {userData ? (
          <div className="flex items-center gap-4">
            {/* Hiển thị avatar và tên */}
            <img
              className="w-[40px] h-[40px] rounded-full  cursor-pointer"
              src={userData.avatar || "/assets/images/default-avatar.png"}
              onMouseEnter={() => setIsOpen(true)}
              onMouseLeave={() => setIsOpen(false)}
            />
            <p className="text-[14px] font-semibold">{userData.userName}</p>

            {isOpen && (
              <div
                className="absolute top-full right-[32px] w-[240px] bg-white shadow-lg border border-gray-200 rounded-lg -mt-5"
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
              >
                <div className="p-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={
                        userData.avatar || "/assets/images/default-avatar.png"
                      }
                      alt="User Avatar"
                      className="w-[50px] h-[50px] rounded-full"
                    />
                    <div>
                      <p className="text-lg font-semibold">
                        {userData.userName || "Anonymous"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {userData.email || "No Email"}
                      </p>
                    </div>
                  </div>
                </div>
                <hr className="border-t border-gray-300" />
                <div className="py-2">
                  <div className="px-4 py-2 text-left font-medium cursor-pointer hover:bg-gray-100">
                    <Link
                      to={`${
                        userData.role === "candidate"
                          ? "/user"
                          : userData.role === "enterprise"
                          ? "/enterprice"
                          : "/403"
                      }`}
                    >
                      Thông tin cá nhân
                    </Link>
                  </div>

                  <p className="px-4 py-2 text-left font-medium cursor-pointer hover:bg-gray-100">
                    Cài đặt
                  </p>
                </div>
                <hr className="border-t border-gray-300" />
                <div
                  onClick={showModal}
                  className="px-4 py-3 flex items-center rounded-b-md gap-2 text-left font-medium text-red-500 cursor-pointer hover:bg-red-100"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.627 9.74668L13.3336 8.04001L11.627 6.33334"
                      stroke="#BC2228"
                      stroke-width="1.5"
                      stroke-miterlimit="10"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M6.50586 8.04001H13.2859"
                      stroke="#BC2228"
                      stroke-width="1.5"
                      stroke-miterlimit="10"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M7.83919 13.3333C4.89253 13.3333 2.50586 11.3333 2.50586 7.99999C2.50586 4.66666 4.89253 2.66666 7.83919 2.66666"
                      stroke="#BC2228"
                      stroke-width="1.5"
                      stroke-miterlimit="10"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>

                  <p>Đăng xuất</p>
                </div>
              </div>
            )}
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

      <Modal
        title="Đăng xuất"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="Đồng ý"
        cancelText="Hủy"
      >
        <p>Bạn có chắc chắn muốn đăng xuất không?</p>
      </Modal>
    </div>
  );
}
