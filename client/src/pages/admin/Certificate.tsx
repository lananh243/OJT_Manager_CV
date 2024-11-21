import React, { useEffect, useMemo, useState } from 'react';
import MenuAdmin from '../../components/MenuAdmin';
import type { Certificate } from '../../interface/certificate/certificate';
import axios from 'axios';

export default function Certificate() {
  const baseURL = "http://localhost:8080/certificates";

  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAddLevelModalOpen, setIsAddLevelModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCertificateId, setSelectedCertificateId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    type: '',
    value: '',
    level: [{ number: '' }]
  });
  const [levelData, setLevelData] = useState({ number: '' });
  // tìm kiếm
  const [searchQuery, setSearchQuery] = useState(''); // State để lưu giá trị tìm kiếm
  // lọc theo câp độ
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const handleLevelFilterChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedLevel(event.target.value);
  };


  const filteredCertificates = useMemo(() => {
    return certificates.filter(certificate => {
      const matchesSearchQuery = certificate.type.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLevel = selectedLevel ? certificate.level.some(l => l.number === selectedLevel) : true;
      return matchesSearchQuery && matchesLevel;
    });
  }, [certificates, searchQuery, selectedLevel]); // Chỉ chạy lại khi các dependencies thay đổi





  // Hàm xử lý khi người dùng thay đổi giá trị tìm kiếm
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  // Lọc danh sách chứng chỉ dựa trên từ khóa tìm kiếm
  // const filteredCertificates = certificates.filter(certificate =>
  //   certificate.type.toLowerCase().includes(searchQuery.toLowerCase())
  // );
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;  // Set the number of items per page
  // Sử dụng danh sách đã lọc cho việc phân trang
  const indexOfLastCertificate = currentPage * usersPerPage;
  const indexOfFirstCertificate = indexOfLastCertificate - usersPerPage;
  const currentCertificates = filteredCertificates.slice(indexOfFirstCertificate, indexOfLastCertificate);



  // phân trang

  // // Paginate certificates
  // const indexOfLastCertificate = currentPage * usersPerPage;
  // const indexOfFirstCertificate = indexOfLastCertificate - usersPerPage;
  // const currentCertificates = certificates.slice(indexOfFirstCertificate, indexOfLastCertificate);
  // Handle page change
  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };


  // Hàm gọi API để lấy dữ liệu chứng chỉ
  useEffect(() => {
    fetch(`${baseURL}`)
      .then(response => response.json())
      .then(data => setCertificates(data))
      .catch(error => console.error('Error fetching certificates:', error));
  }, []);

  // Hàm để cập nhật formData khi có thay đổi trong input
  const handleFormChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAdd = async (event: React.FormEvent) => {
    event.preventDefault();
    const newCertificate = {
      ...formData,
      level: [{ number: levelData.number }], // Thêm cấp độ từ levelData
    };

    try {
      const response = await axios.post(baseURL, newCertificate);
      if (response.status === 201) {
        setCertificates([...certificates, response.data]); // Cập nhật danh sách chứng chỉ
        setIsAddModalOpen(false); // Đóng modal
        // Reset form data
        setFormData({ type: '', value: '', level: [{ number: '' }] });
        setLevelData({ number: '' });
      }
    } catch (error) {
      console.error("Error adding certificate:", error);
    }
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
        const selectedCertificate = certificates.find(cert => cert.id === selectedCertificateId);

        if (selectedCertificate) {
          const updatedCertificate = {
            ...selectedCertificate,
            level: [...selectedCertificate.level, levelData] // Thêm level mới vào mảng level
          };

          const response = await axios.put(`${baseURL}/${selectedCertificateId}`, updatedCertificate);

          if (response.status === 200) {
            const updatedCertificates = certificates.map(cert =>
              cert.id === selectedCertificateId ? response.data : cert
            );
            setCertificates(updatedCertificates);
            setIsAddLevelModalOpen(false); // Đóng modal sau khi thêm xong
            setLevelData({ number: '' }); // Reset dữ liệu cấp độ
          }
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
      fetch(`${baseURL}/${selectedCertificateId}`, {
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
      type: certificate.type,
      value: certificate.value,
      level: certificate.level,
    });
    setIsEditModalOpen(true);
  };

  // Hàm xử lý sửa chứng chỉ
  const handleEdit = (event: React.FormEvent) => {
    event.preventDefault();
    if (selectedCertificateId !== null) {
      const updatedCertificate = {
        ...formData,
        id: selectedCertificateId,
      };

      fetch(`${baseURL}/${selectedCertificateId}`, {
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
            {/* tìm kiếm */}
            <input
              className="border rounded-md p-2 sm:max-w-xs h-[40px] ml-[350px]"
              placeholder="Tìm kiếm chứng chỉ..."
              value={searchQuery}
              onChange={handleSearchChange} // Xử lý sự kiện thay đổi
            />
            {/* lọc theo cấp độ */}
            <select
              className="border rounded-md p-2 sm:max-w-xs h-[40px]"
              value={selectedLevel || ''}
              onChange={handleLevelFilterChange}
            >
              <option value="">Tất cả cấp độ</option>
              {Array.from(new Set(certificates.flatMap(certificate => Array.isArray(certificate.level) ? certificate.level.map(level => level.number) : [])))
                .map(levelNumber => (
                  <option key={levelNumber} value={levelNumber}>
                    {levelNumber}
                  </option>
                ))}

            </select>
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
                <td className="font-semibold">| Tên Chứng chỉ</td>
                <td className="font-semibold">| Giá trị Chứng chỉ</td>
                <td className="font-semibold">| Cấp độ</td>
                <td className="font-semibold">| Hành động</td>
              </tr>
            </thead>
            <tbody>
              {currentCertificates.map((certificate: Certificate) => (
                <tr key={certificate.id} className=" border-t border-gray-200 hover:bg-gray-100">
                  <td className="px-4 py-2">{certificate.id}</td>
                  <td className="px-4 py-2">{certificate.type}</td>
                  <td className="px-4 py-2">{certificate.value}</td>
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
                    <label htmlFor="type" className="block text-sm font-medium text-gray-700">Tên Chứng chỉ</label>
                    <input
                      id="type"
                      type="text"
                      name="type"
                      value={formData.type}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="value" className="block text-sm font-medium text-gray-700">Giá trị chứng chỉ</label>
                    <input
                      id="value"
                      type="text"
                      name="value"
                      value={formData.value}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="number" className="block text-sm font-medium text-gray-700">Cấp độ</label>
                    <input
                      id="number"
                      type="text"
                      value={levelData.number}
                      onChange={handleLevelChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-red-600 text-white font-semibold py-2 rounded hover:bg-red-700"
                  >
                    Thêm
                  </button>
                </form>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="mt-4 w-full bg-gray-300 text-gray-800 font-semibold py-2 rounded hover:bg-gray-400"
                >
                  Đóng
                </button>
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
                    <label htmlFor="number" className="block text-sm font-medium text-gray-700">Cấp độ</label>
                    <input
                      id="number"
                      type="text"
                      value={levelData.number}
                      onChange={handleLevelChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-red-600 text-white font-semibold py-2 rounded hover:bg-red-700"
                  >
                    Thêm cấp độ
                  </button>
                </form>
                <button
                  onClick={() => setIsAddLevelModalOpen(false)}
                  className="mt-4 w-full bg-gray-300 text-gray-800 font-semibold py-2 rounded hover:bg-gray-400"
                >
                  Đóng
                </button>
              </div>
            </div>
          )}

          {/* Modal for Delete */}
          {isDeleteModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-[300px]">
                <h2 className="text-xl font-semibold mb-4">Xóa Chứng chỉ</h2>
                <p>Bạn có chắc chắn muốn xóa chứng chỉ này không?</p>
                <div className="flex justify-end gap-4 mt-4">
                  <button
                    onClick={() => setIsDeleteModalOpen(false)}
                    className="bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded hover:bg-gray-400"
                  >
                    Hủy
                  </button>
                  <button
                    onClick={handleDelete}
                    className="bg-red-600 text-white font-semibold py-2 px-4 rounded hover:bg-red-700"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Modal for Edit */}
          {isEditModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
                <h2 className="text-xl font-semibold mb-4">Sửa Chứng chỉ</h2>
                <form onSubmit={handleEdit}>
                  <div className="mb-4">
                    <label htmlFor="type" className="block text-sm font-medium text-gray-700">Tên Chứng chỉ</label>
                    <input
                      id="type"
                      type="text"
                      name="type"
                      value={formData.type}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="value" className="block text-sm font-medium text-gray-700">Giá trị chứng chỉ</label>
                    <input
                      id="value"
                      type="text"
                      name="value"
                      value={formData.value}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-red-600 text-white font-semibold py-2 rounded hover:bg-red-700"
                  >
                    Sửa
                  </button>
                </form>
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="mt-4 w-full bg-gray-300 text-gray-800 font-semibold py-2 rounded hover:bg-gray-400"
                >
                  Đóng
                </button>
              </div>
            </div>
          )}
        </div>



        {/* Pagination */}
        <div className="flex justify-center mt-[-10px]">
          {Array.from(
            { length: Math.ceil(certificates.length / usersPerPage) },
            (_, index) => (
              <button
                key={index}
                onClick={() => handlePageChange(index + 1)}
                className={`px-3 py-1 mx-1 ${index + 1 === currentPage ? "bg-red-600 text-white" : "bg-gray-200"}`}
              >
                {index + 1}
              </button>
            )
          )}
        </div>

      </div>


    </div>

  );
}
