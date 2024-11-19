import { useEffect, useState } from "react";
import Header from "../../components/Header";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import { useDispatch, useSelector } from "react-redux";
import {
  addCertificateToCandidate,
  getAllCandidateCertificate,
} from "../../services/certificate.service";
import { Select } from "antd";

export default function ManagerCertificateCandidate() {
  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [type, setType] = useState("");
  const [grade, setGrade] = useState("");
  const [receivedDate, setReceivedDate] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const certificateCandidate = useSelector(
    (state: any) => state.certificateCandidate.certificates
  );

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    dispatch(getAllCandidateCertificate());
  }, [dispatch]);

  const gradeOptions: any = {
    "Tiếng Nhật": [
      { value: "N1", label: "N1" },
      { value: "N2", label: "N2" },
      { value: "N3", label: "N3" },
    ],
    TOEIC: [
      { value: "600+", label: "600+" },
      { value: "750+", label: "750+" },
      { value: "900+", label: "900+" },
    ],
    "Kĩ sư CNTT": [
      { value: "Fresher", label: "Fresher" },
      { value: "Junior", label: "Junior" },
      { value: "Senior", label: "Senior" },
    ],
    IELTS: [
      { value: "6.5", label: "6.5" },
      { value: "7.5", label: "7.5" },
      { value: "8.0", label: "8.0" },
    ],
    "Thạc sĩ Khoa học máy tính": [
      { value: "GPA 3.5", label: "GPA 3.5" },
      { value: "GPA 3.8", label: "GPA 3.8" },
      { value: "GPA 4.0", label: "GPA 4.0" },
    ],
  };
  const addCertificate = async () => {
    if (!type || !grade || !receivedDate) {
      setError(
        "Vui lòng chọn đầy đủ thông tin chứng chỉ, xếp loại và ngày cấp."
      );
      return;
    }

    const newCertificate = {
      type,
      grade,
      receivedDate,
    };

    await dispatch(addCertificateToCandidate(newCertificate));

    setType("");
    setGrade("");
    setReceivedDate("");
    setError("");
    closeModal();
  };

  const navigate = useNavigate();
  const handleManageCVClick = () => navigate("/manage-cv");
  const handlePersonalInfoClick = () => navigate("/changeinfo");
  const handleManageCertificateCandid = () =>
    navigate("/manageCandidate-certificate");

  return (
    <div>
      <Header />
      <div className="flex">
        <div className="w-full lg:w-[402px] border-b lg:border-r bg-[#FFFFFF] p-4 lg:p-8">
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
            <div
              className="flex items-center gap-3"
              onClick={handlePersonalInfoClick}
            >
              <img src="../src/assets/icons/icon1.png" alt="Info" />
              <h1 className="text-gray-900 font-semibold cursor-pointer">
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
              onClick={handleManageCertificateCandid}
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
        <div className="bg-gray-100 flex flex-col w-full h-auto">
          <div className="flex pt-[32px] px-[24px]">
            <div>
              <h1 className="font-bold">Danh sách chứng chỉ</h1>
              <p className="text-gray-500 pt-2">
                Hãy xem và cập nhật chứng chỉ của bạn
              </p>
            </div>
            <label
              onClick={openModal}
              className="ml-auto mr-24 flex items-center gap-2 bg-red-100 w-[186px] h-12 px-4 rounded-lg cursor-pointer"
            >
              <img src="../src/assets/icons/add-circle.svg" alt="" />
              <p className="text-[#AB1F24] text-base font-bold">
                Thêm chứng chỉ
              </p>
            </label>
          </div>
          <div className="mt-6 ml-6 w-[1020px]">
            <table className="w-full">
              <thead className="text-[#AB1F24] text-sm bg-[#FFF6F7]">
                <tr>
                  <th className="h-[50px]">STT</th>
                  <th>| Loại chứng chỉ</th>
                  <th>| Xếp loại</th>
                  <th>| Thời gian / Ngày cấp</th>
                </tr>
              </thead>
              <tbody className="bg-[#fffdfd] text-center">
                {certificateCandidate.map((cert: any, index: number) => (
                  <tr key={index} className="border-b-2 border-gray-200">
                    <td className="h-[50px]">{index + 1}</td>
                    <td>{cert.type}</td>
                    <td>{cert.grade}</td>
                    <td>{cert.receivedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg p-8 w-[540px] h-[500px]">
            <h2 className="text-xl font-bold mb-4">Thêm Chứng Chỉ</h2>
            <hr className="mb-4" />
            <label className="block mb-2">Chứng chỉ/Bằng cấp</label>
            <Select
              value={type}
              onChange={(value) => {
                setType(value);
                setGrade("");
              }}
              className="border rounded w-full h-11"
              options={[
                { value: "Chọn chứng chỉ" },
                { value: "Tiếng Nhật", label: "Tiếng Nhật" },
                { value: "TOEIC", label: "TOEIC" },
                { value: "Kĩ sư CNTT", label: "Kĩ sư CNTT" },
                { value: "IELTS", label: "IELTS" },
                {
                  value: "Thạc sĩ Khoa học máy tính",
                  label: "Thạc sĩ Khoa học máy tính",
                },
              ]}
            />
            <br />
            <br />

            <label className="block mb-2">Xếp loại</label>
            <Select
              value={grade}
              onChange={(value) => setGrade(value)}
              className="border rounded w-full h-11"
              options={gradeOptions[type]}
              placeholder="Chọn cấp độ"
            />

            <br />
            <br />
            <label className="block mb-2">Thời hạn/ Ngày cấp</label>
            <input
              type="date"
              value={receivedDate}
              onChange={(e) => setReceivedDate(e.target.value)}
              className="w-full p-2 border border-gray-300 h-11 rounded mb-4"
            />
            <br />
            {error && <p className="text-red-600 mt-3">{error}</p>}
            <br />
            <div className="flex justify-end gap-4">
              <button
                onClick={closeModal}
                className="bg-gray-200 px-4 py-2 rounded"
              >
                Hủy
              </button>
              <button
                onClick={addCertificate}
                className="bg-red-500 text-white px-4 py-2 rounded flex items-center gap-2"
              >
                <span>+</span> Thêm Chứng chỉ
              </button>
            </div>
          </div>
        </div>
      )}
      <br />
      <div className="mt-28">
        <Footer />
      </div>
    </div>
  );
}
