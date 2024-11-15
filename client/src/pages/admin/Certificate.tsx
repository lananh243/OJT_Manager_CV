import React, { useEffect, useState } from 'react';
import MenuAdmin from '../../components/MenuAdmin';
import type { Certificate } from '../../interface/certificate/certificate';
import axios from 'axios';

export default function Certificate() {
  const baseURL = "http://localhost:8080";

  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAddLevelModalOpen, setIsAddLevelModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCertificateId, setSelectedCertificateId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    receivedDate: '',
    expirationDate: '',
    certificateValue: '',
    level: [{ number: '' }]
  });
  const [levelData, setLevelData] = useState({ number: '' });

  // Hàm gọi API để lấy dữ liệu chứng chỉ
  useEffect(() => {
    fetch(`${baseURL}/certificates`) // Thay đổi URL nếu cần
      .then(response => response.json())
      .then(data => setCertificates(data))
      .catch(error => console.error('Error fetching certificates:', error));
  }, []);

  // Hàm để cập nhật formData khi có thay đổi trong input
  const handleFormChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  // Hàm xử lý thêm chứng chỉ
  const handleAdd = (event: React.FormEvent) => {
    event.preventDefault();
    const newCertificate = {
      ...formData,
      id: certificates.length + 1,
    };
    fetch(`${baseURL}/certificates`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newCertificate)
    })
      .then(response => response.json())
      .then(data => {
        setCertificates([...certificates, data]);
        setIsAddModalOpen(false); // Đóng modal sau khi thêm thành công
        setFormData({ receivedDate: '', expirationDate: '', certificateValue: '', level: [{ number: '' }] }); // Reset form data
      })
      .catch(error => console.error("Error adding certificate:", error));
  };

  // Hàm mở modal và thiết lập ID chứng chỉ được chọn
  const openAddLevelModal = (certificateId: number) => {
    setSelectedCertificateId(certificateId);
    setIsAddLevelModalOpen(true);
  };

  // Hàm thêm cấp độ vào chứng chỉ thông qua API
  const handleAddLevel = async (event: React.FormEvent) => {
    event.preventDefault();
    if (selectedCertificateId !== null) {
      try {
        // Gọi API để thêm cấp độ mới
        const response = await axios.post(`${baseURL}/api/certificates/add-level`, {
          certificateId: selectedCertificateId,
          levelData: levelData,
        });

        if (response.status === 200) {
          const updatedCertificate = response.data; // Dữ liệu trả về từ API
          const updatedCertificates = certificates.map(cert =>
            cert.id === selectedCertificateId
              ? updatedCertificate // Cập nhật chứng chỉ với cấp độ mới
              : cert
          );
          setCertificates(updatedCertificates);
          setIsAddLevelModalOpen(false); // Đóng modal sau khi thêm xong
          setLevelData({ number: '' }); // Reset dữ liệu cấp độ
        } else {
          console.error('Failed to add level');
        }
      } catch (error) {
        console.error('Error adding level:', error);
      }
    }
  };

  // Hàm để cập nhật giá trị level cho modal thêm cấp độ
  const handleLevelChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setLevelData({ number: value });
  };




  // Hàm mở modal xác nhận xóa
  const openDeleteModal = (certificateId: number) => {
    setSelectedCertificateId(certificateId);
    setIsDeleteModalOpen(true);
  };



  // Hàm xóa chứng chỉ
  const handleDelete = () => {
    if (selectedCertificateId !== null) {
      fetch(`${baseURL}/certificates/${selectedCertificateId}`, {
        method: "DELETE"
      })
        .then(response => {
          if (response.ok) {
            setCertificates(certificates.filter(cert => cert.id !== selectedCertificateId));
            setIsDeleteModalOpen(false);
          } else {
            console.error("Failed to delete certificate");
          }
        })
        .catch(error => console.error("Error deleting certificate:", error));
    }
  };




  // Hàm mở modal sửa và thiết lập formData với dữ liệu chứng chỉ đã chọn
  const openEditModal = (certificate: Certificate) => {
    setSelectedCertificateId(certificate.id);
    setFormData({
      receivedDate: certificate.receivedDate,
      expirationDate: certificate.expirationDate,
      certificateValue: certificate.certificateValue,
      level: certificate.level,
    });
    setIsEditModalOpen(true);
  }

  // Hàm xử lý sửa chứng chỉ
  const handleEdit = (event: React.FormEvent) => {
    event.preventDefault();
    if (selectedCertificateId !== null) {
      const updatedCertificate = {
        ...formData,
        id: selectedCertificateId,
      };
      fetch(`${baseURL}/certificates/${selectedCertificateId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedCertificate)
      })
        .then(response => response.json())
        .then(data => {
          const updatedCertificates = certificates.map(cert =>
            cert.id === selectedCertificateId ? data : cert
          );
          setCertificates(updatedCertificates);
          setIsEditModalOpen(false); // Đóng modal sau khi sửa xong
        })
        .catch(error => console.error("Error editing certificate:", error));
    }
  };


  return (
    <div className='flex'>
      <div>
        <MenuAdmin />
      </div>
      <div className="w-screen">
        <br />
        <div className="p-[20px]">
          <div className="flex justify-between">
            <h1 className="text-3xl font-bold mb-4">Chứng chỉ</h1>
            <button
              className="bg-red-600 text-white font-semibold p-[7px] rounded h-[40px]"
              onClick={() => setIsAddModalOpen(true)}
            >
              Thêm chứng chỉ
            </button>
          </div>
          <hr />
          <br />
          <table border={1} className="border w-full h-[60px] shadow-md rounded-lg border-gray-200 text-center">
            <thead className="bg-red-100 text-red-800 text-[16px] h-[50px]">
              <tr>
                <td className="font-semibold">| ID</td>
                <td className="font-semibold">| Ngày nhận</td>
                <td className="font-semibold">| Ngày hết hạn</td>
                <td className="font-semibold">| Giá trị chứng chỉ</td>
                <td className="font-semibold">| Cấp độ</td>
                <td className="font-semibold">| Hành động</td>
              </tr>
            </thead>
            <tbody>
              {certificates.map((certificate: Certificate) => (
                <tr key={certificate.id} className="hover:bg-gray-100">
                  <td className="px-4 py-2">{certificate.id}</td>
                  <td className="px-4 py-2">{new Date(certificate.receivedDate).toLocaleDateString()}</td>
                  <td className="px-4 py-2">{new Date(certificate.expirationDate).toLocaleDateString()}</td>
                  <td className="px-4 py-2">{certificate.certificateValue}</td>
                  <td className="px-4 py-2">{Array.isArray(certificate.level) ? certificate.level.map(l => l.number).join(', ') : certificate.level}</td>
                  <td className="flex gap-[10px] justify-center">
                    <button onClick={() => openAddLevelModal(certificate.id)} className="px-4 py-2 bg-gray-50 text-red-500 rounded hover:bg-white">Thêm cấp độ</button>
                    <button onClick={() => openEditModal(certificate)} className="rounded p-3 bg-red-700 text-white w-[80px] h-[40px]">Sửa</button>
                    <button onClick={() => openDeleteModal(certificate.id)} className="px-4 py-2 bg-gray-300 text-white rounded hover:bg-gray-500">Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Modal for Add chứng chỉ */}
          {isAddModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
                <h2 className="text-xl font-semibold mb-4">Thêm Chứng chỉ</h2>
                <form onSubmit={handleAdd}>
                  <div className="mb-4">
                    <label htmlFor="receivedDate" className="block text-sm font-medium text-gray-700">Ngày nhận</label>
                    <input
                      id="receivedDate"
                      type="date"
                      name="receivedDate"
                      value={formData.receivedDate}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="expirationDate" className="block text-sm font-medium text-gray-700">Ngày hết hạn</label>
                    <input
                      id="expirationDate"
                      type="date"
                      name="expirationDate"
                      value={formData.expirationDate}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="certificateValue" className="block text-sm font-medium text-gray-700">Giá trị chứng chỉ</label>
                    <input
                      id="certificateValue"
                      type="text"
                      name="certificateValue"
                      value={formData.certificateValue}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="level" className="block text-sm font-medium text-gray-700">Level</label>
                    <input
                      id="level"
                      type="text"
                      name="level"
                      value={formData.level[0].number}
                      onChange={handleLevelChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <div className="flex justify-end gap-4">
                    <button
                      type="button"
                      className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-500"
                      onClick={() => setIsAddModalOpen(false)}
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-800"
                    >
                      Thêm
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Modal for Add Level */}
          {isAddLevelModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
                <h2 className="text-xl font-semibold mb-4">Thêm Cấp độ</h2>
                <form onSubmit={handleAddLevel}>
                  <div className="mb-4">
                    <label htmlFor="levelNumber" className="block text-sm font-medium text-gray-700">Level Number</label>
                    <input
                      id="levelNumber"
                      type="text"
                      name="levelNumber"
                      value={levelData.number}
                      onChange={handleLevelChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <div className="flex justify-end gap-4">
                    <button
                      type="button"
                      className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-500"
                      onClick={() => setIsAddLevelModalOpen(false)}
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-800"
                    >
                      Thêm
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}




          {/* Modal for Delete chứng chỉ */}
          {isDeleteModalOpen && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
                <h2 className="text-xl font-semibold mb-4">Xác nhận xóa</h2>
                <p>Bạn có chắc chắn muốn xóa chứng chỉ này không?</p>
                <div className="flex justify-end gap-4 mt-4">
                  <button
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-500"
                    onClick={() => setIsDeleteModalOpen(false)}
                  >
                    Hủy
                  </button>
                  <button
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-800"
                    onClick={handleDelete}
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
          )}



          {/* Modal for Edit chứng chỉ */}
          {isEditModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
                <h2 className="text-xl font-semibold mb-4">Sửa Chứng chỉ</h2>
                <form onSubmit={handleEdit}>
                  <div className="mb-4">
                    <label htmlFor="receivedDate" className="block text-sm font-medium text-gray-700">Ngày nhận</label>
                    <input
                      id="receivedDate"
                      type="date"
                      name="receivedDate"
                      value={formData.receivedDate}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="expirationDate" className="block text-sm font-medium text-gray-700">Ngày hết hạn</label>
                    <input
                      id="expirationDate"
                      type="date"
                      name="expirationDate"
                      value={formData.expirationDate}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="certificateValue" className="block text-sm font-medium text-gray-700">Giá trị chứng chỉ</label>
                    <input
                      id="certificateValue"
                      type="text"
                      name="certificateValue"
                      value={formData.certificateValue}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <div className="flex justify-end gap-4">
                    <button
                      type="button"
                      className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-500"
                      onClick={() => setIsEditModalOpen(false)}
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-800"
                    >
                      Lưu
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
