import { useNavigate } from "react-router-dom";

export default function MenuCandidate() {
  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const navigate = useNavigate();

  const handleManageCVClick = () => {
    navigate("/private/manage-cv");
  };

  const handlePersonalInfoClick = () => {
    navigate("/changeinfo");
  };

  const handleManageCertificate = () => {
    navigate("/private/manageCandidate-certificate");
  };

  const handleManagerInterview = () => {
    navigate(`/manageCandidate-interview/${userData.id}`);
  };
  return (
    <div>
      <div className="w-[402px] bg-[#FFFFFF] p-4 lg:p-8">
        <div className="flex items-center gap-4 mb-8">
          <img src="../src/assets/images/Dropdown.png" alt="Profile" />
          <div>
            <h1 className="font-bold text-lg">
              {userData.firstName} {userData.lastName}
            </h1>
            <p className="text-gray-500">{userData.email}</p>
          </div>
        </div>
        <hr />
        <div className="flex flex-col gap-6 mt-7">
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
            onClick={handleManageCertificate}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img src="../src/assets/icons/award.png" alt="Schedule" />
            <h1 className="text-gray-900 font-semibold">Quản lý chứng chỉ</h1>
          </div>
          <div
            onClick={handleManagerInterview}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img src="../src/assets/icons/icon3.png" alt="Schedule" />
            <h1 className="text-gray-900 font-semibold">Lịch phỏng vấn</h1>
          </div>
          <div className="flex items-center gap-3">
            <img src="../src/assets/icons/icon4.png" alt="Password" />
            <h1 className="text-gray-900 font-semibold">Đổi mật khẩu</h1>
          </div>
        </div>
      </div>
    </div>
  );
}
