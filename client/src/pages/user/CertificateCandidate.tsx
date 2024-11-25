import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addCertificateToCandidate,
  getAllCandidateCertificate,
  updateCertificateToCandidate,
} from "../../services/certificate.service";
import { Select } from "antd";
import MenuCandidate from "@/components/MenuCandidate";

export default function ManagerCertificateCandidate() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCertificateId, setEditingCertificateId] = useState(null);
  const [type, setType] = useState<string | null>("");
  const [grade, setGrade] = useState<string | null>("");
  const [receivedDate, setReceivedDate] = useState("");
  const [expirationDate, setExpirationDate] = useState("");
  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const certificateCandidate = useSelector(
    (state: any) => state.certificateCandidate.certificates
  );

  // Tạo options cho Select type
  const typeOptions = [
    { value: "", label: "Chọn chứng chỉ" },
    ...[
      ...new Set(
        certificateCandidate.map((certificate: any) => certificate.type)
      ),
    ].map((type) => ({ value: type, label: type })),
  ];

  const openModal = () => setIsModalOpen(true);
  const resetForm = () => {
    setType("");
    setGrade("");
    setReceivedDate("");
    setExpirationDate("");
    setError("");
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCertificateId(null);
    resetForm();
  };

  useEffect(() => {
    dispatch(getAllCandidateCertificate());
  }, [dispatch]);

  const addCertificate = async (certificates: any) => {
    if (!type || !grade || !receivedDate || !expirationDate) {
      setError("Vui lòng chọn đầy đủ thông tin chứng chỉ .");
      return;
    }

    // Kiểm tra ngày cấp không lớn hơn ngày hết hạn
    if (new Date(receivedDate) > new Date(expirationDate)) {
      setError("Ngày cấp không được lớn hơn ngày hết hạn.");
      return;
    }

    const newCertificate = {
      idUser: userData.id,
      certificate: { ...certificates },
      id: editingCertificateId,
      type,
      grade,
      receivedDate,
      expirationDate,
    };

    if (editingCertificateId !== null) {
      await dispatch(
        updateCertificateToCandidate(editingCertificateId, newCertificate)
      );
    } else {
      await dispatch(addCertificateToCandidate(newCertificate));
    }
    closeModal();
  };

  const handleEditCertificate = (cert: any) => {
    setEditingCertificateId(cert.id);
    setType(cert.type);
    setGrade(cert.grade);
    setReceivedDate(cert.receivedDate);
    setExpirationDate(cert.expirationDate);
    openModal();
  };

  // Lọc cấp độ theo loại chứng chỉ đã chọn
  const gradeOptions =
    certificateCandidate
      .find((certificate: any) => certificate.type === type)
      ?.level.map((level: any) => ({
        value: level.number,
        label: level.number,
      })) || [];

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
                  <th>| Ngày cấp</th>
                  <th>| Thời Hạn </th>
                  <th>| Hành động</th>
                </tr>
              </thead>
              <tbody className="bg-[#fffdfd] text-center">
                {certificateCandidate.map((cert: any, index: number) => (
                  <tr key={index} className="border-b-2 border-gray-200">
                    <td className="h-[50px]">{index + 1}</td>
                    <td>{cert.type}</td>
                    <td>{cert.grade}</td>
                    <td>{cert.receivedDate}</td>
                    <td>{cert.expirationDate}</td>
                    <td>
                      <div className="flex gap-4 justify-center">
                        <button
                          onClick={() => handleEditCertificate(cert)}
                          className="bg-orange-400 w-12 text-white h-7 rounded-md"
                        >
                          Sửa
                        </button>
                        <button className="bg-red-400 w-12 text-white h-7 rounded-md">
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg p-8 w-[540px] ">
            <h2 className="text-xl font-bold mb-4">
              {editingCertificateId ? "Sửa Chứng Chỉ" : "Thêm Chứng Chỉ"}
            </h2>
            <hr className="mb-4" />
            <label className="block mb-2">Chứng chỉ/Bằng cấp</label>
            <Select
              value={type}
              onChange={(option) => {
                setType(option);
                setGrade("");
              }}
              className="border rounded w-full h-11"
              options={typeOptions}
            />
            <br />

            <label className="block mb-2">Xếp loại</label>
            <Select
              value={grade}
              onChange={(option) => setGrade(option)}
              className="border rounded w-full h-11"
              options={gradeOptions}
              placeholder="Chọn cấp độ"
            />
            <br />
            <label className="block mb-2">Ngày cấp</label>
            <input
              type="date"
              value={receivedDate}
              onChange={(e) => setReceivedDate(e.target.value)}
              className="w-full p-2 border border-gray-300 h-11 rounded mb-4"
            />
            <br />
            <label className="block mb-2">Thời hạn</label>
            <input
              type="date"
              value={expirationDate}
              onChange={(e) => setExpirationDate(e.target.value)}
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
                <span>+</span>{" "}
                {editingCertificateId ? "Cập Nhật Chứng Chỉ" : "Thêm Chứng Chỉ"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
