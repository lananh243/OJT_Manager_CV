import { useEffect, useState } from "react";
import Header from "../../components/Header";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import { useDispatch, useSelector } from "react-redux";
import {
  addCertificateToCandidate,
  getAllCandidateCertificate,
} from "../../services/certificate.service";

export default function ManagerCertificateCandidate() {
  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [certificateValue, setCertificateValue] = useState("");
  const [grade, setGrade] = useState("");
  const [receivedDate, setReceivedDate] = useState("");

  const dispatch = useDispatch();
  const certificateCandidate = useSelector(
    (state) => state.certificateCandidate.certificates
  );

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    dispatch(getAllCandidateCertificate());
  }, [dispatch]);

  const addCertificate = async () => {
    const newCertificate = {
      certificateValue,
      grade,
      receivedDate,
    };

    await dispatch(addCertificateToCandidate(newCertificate));

    setCertificateValue("");
    setGrade("");
    setReceivedDate("");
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
                {certificateCandidate.map((cert, index) => (
                  <tr key={index} className="border-b-2 border-gray-200">
                    <td className="h-[50px]">{index + 1}</td>
                    <td>{cert.certificateValue}</td>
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
          <div className="bg-white rounded-lg p-8 w-[460px] h-[490px]">
            <h2 className="text-xl font-bold mb-4">Thêm Chứng Chỉ</h2>
            <hr className="mb-4" />
            <label className="block mb-2">Chứng chỉ/Bằng cấp</label>
            <select
              value={certificateValue} // this binds the value to state
              onChange={(e) => setCertificateValue(e.target.value)} // updates state on change
              className="border rounded w-full h-11"
            >
              <option value="">Chọn chứng chỉ</option>
              <option value="TOEIC">TOEIC</option>
              <option value="CNTT">Kỹ sư CNTT</option>
              <option value="Thạc sĩ">Thạc sĩ Khoa học Máy tính</option>
              <option value="IELTS">IELTS</option>
            </select>

            <br />
            <br />
            <label className="block mb-2">Xếp loại</label>
            <input
              type="text"
              placeholder="780/990"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="w-full p-2 border border-gray-300 h-11 rounded mb-4"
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
      <div className="mt-28">
        <Footer />
      </div>
    </div>
  );
}
