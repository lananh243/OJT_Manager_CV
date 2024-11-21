import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addCertificateToCandidate,
  getAllCandidateCertificate,
} from "../../services/certificate.service";
import { Select } from "antd";
import MenuCandidate from "@/components/MenuCandidate";

export default function ManagerCertificateCandidate() {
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
  return (
    <div>
      <div className="flex">
        <MenuCandidate />
        <div className="bg-gray-100 flex flex-col w-full h-screen">
          <div className="w-[999px] flex pt-[32px] justify-between px-[24px] ">
            <div>
              <h1 className="font-bold text-lg text-[#2D2C2C]">
                Danh sách chứng chỉ
              </h1>
              <p className="text-gray-500 pt-2">
                Hãy xem và cập nhật chứng chỉ của bạn
              </p>
            </div>
            <div
              onClick={openModal}
              className=" flex items-center gap-2 bg-red-100 w-[186px] h-12 justify-center rounded-lg cursor-pointer"
            >
              <img src="../src/assets/icons/add-circle.svg" alt="" />
              <p className="text-[#AB1F24] text-base font-bold">
                Thêm chứng chỉ
              </p>
            </div>
          </div>
          <div className="mt-6 ml-6 w-[950px]">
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
    </div>
  );
}
