import React, { useEffect, useState } from "react";
import MenuAdmin from "../../components/MenuAdmin";

// Interfaces
interface CvLanguage {
  id: number;
  code: string;
  name: string;
  status: boolean;
}

export default function CvLanguage() {
  const [cvLanguages, setCvLanguages] = useState<CvLanguage[]>([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [languageToDelete, setLanguageToDelete] = useState<CvLanguage | null>(null);
  const [languageToEdit, setLanguageToEdit] = useState<CvLanguage | null>(null);
  const [formData, setFormData] = useState<CvLanguage>({
    id: 0,
    code: "",
    name: "",
    status: false,
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(5);


  // sắp xếp
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const handleSortChange = (order: "asc" | "desc") => {
    setSortOrder(order);
    setCvLanguages((prevLanguages) =>
      [...prevLanguages].sort((a, b) => {
        if (order === "asc") return a.code.localeCompare(b.code);
        return b.code.localeCompare(a.code);
      })
    );
  };



  // Tìm kiếm
  const [searchQuery, setSearchQuery] = useState("");

  // Hàm xử lý thay đổi ô tìm kiếm
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  // Lọc và phân trang ngôn ngữ
  const filteredLanguages = cvLanguages.filter((lang) =>
    lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lang.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const indexOfLastLanguage = currentPage * usersPerPage;
  const indexOfFirstLanguage = indexOfLastLanguage - usersPerPage;

  const currentLanguages = filteredLanguages.slice(indexOfFirstLanguage, indexOfLastLanguage);


  // Fetch data function
  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:8080/cv-languages");
      const data: CvLanguage[] = await response.json();
      setCvLanguages(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Delete function
  const handleDelete = async () => {
    if (!languageToDelete) return;

    try {
      const response = await fetch(
        `http://localhost:8080/cv-languages/${languageToDelete.id}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        setCvLanguages(cvLanguages.filter((lang) => lang.id !== languageToDelete.id));
      } else {
        throw new Error("Failed to delete");
      }
    } catch (error) {
      console.error("Error deleting language:", error);
    } finally {
      setIsDeleteModalOpen(false);
      setLanguageToDelete(null);
    }
  };

  // Edit function
  const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!languageToEdit) return;

    try {
      const response = await fetch(
        `http://localhost:8080/cv-languages/${languageToEdit.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        setCvLanguages(
          cvLanguages.map((lang) => (lang.id === languageToEdit.id ? formData : lang))
        );
        setIsEditModalOpen(false);
      } else {
        throw new Error("Failed to update");
      }
    } catch (error) {
      console.error("Error updating language:", error);
    }
  };

  // Add function
  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/cv-languages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newLanguage: CvLanguage = await response.json();
        setCvLanguages((prev) => [...prev, newLanguage]);
        setIsAddModalOpen(false);
      } else {
        throw new Error("Failed to add new language");
      }
    } catch (error) {
      console.error("Error adding language:", error);
    }
  };

  // Form input change handler
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Checkbox change handler
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      status: e.target.checked,
    }));
  };

  // Handle page change
  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  // // Get current languages to display based on pagination
  // const indexOfLastLanguage = currentPage * usersPerPage;
  // const indexOfFirstLanguage = indexOfLastLanguage - usersPerPage;
  // const currentLanguages = cvLanguages.slice(indexOfFirstLanguage, indexOfLastLanguage);

  return (
    <div className="flex">
      <div>
        <MenuAdmin />
      </div>

      <div className="w-screen">
        <br />
        <div className="p-7">
          <div className="flex justify-between">
            <h1 className="text-3xl font-bold mb-4">Ngôn ngữ CV</h1>
            {/* tìm kiếm */}
            <input
              type="text"
              placeholder="Tìm kiếm ngôn ngữ..."
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-red-300 ml-[280px] h-[40px]"
              value={searchQuery}
              onChange={handleSearchChange}
            />
            {/* sắp xếp theo mã  */}
            <select
              className="p-2 border border-gray-300 rounded-md h-[40px]"
              value={sortOrder}
              onChange={(e) => handleSortChange(e.target.value as "asc" | "desc")}
            >
              <option value="asc">Sắp xếp abc</option>
              <option value="desc">Sắp xếp zxy</option>
            </select>


            <button
              className="bg-red-600 text-white font-semibold p-[7px] rounded h-[40px]"
              onClick={() => setIsAddModalOpen(true)}
            >
              Thêm ngôn ngữ
            </button>
          </div>
          <div className="bg-red-700 w-full h-[1px]"></div>
          <br />
          <table
            border={1}
            className="border w-full h-[60px] shadow-md rounded-lg border-gray-200 text-center"
          >
            <thead>
              <tr className="bg-[#FFF6F7] text-gray-700">
                <td className="px-4 py-3 text-left font-semibold text-[#AB1F24]">| ID</td>
                <td className="px-4 py-3 text-left font-semibold text-[#AB1F24]">| Mã</td>
                <td className="px-4 py-3 text-left font-semibold text-[#AB1F24]">| Tên</td>
                <td className="px-4 py-3 text-left font-semibold text-[#AB1F24]">| Trạng thái</td>
                <td className="px-4 py-3 text-left font-semibold text-[#AB1F24]">| Hành động</td>
              </tr>
            </thead>
            <tbody>
              {currentLanguages.map((cvLang) => (
                <tr key={cvLang.id} className="hover:bg-gray-100 border-t border-gray-200">
                  <td className="px-4 py-2 text-gray-900 text-left align-middle">{cvLang.id}</td>
                  <td className="px-4 py-2 text-gray-900 text-left align-middle">{cvLang.code}</td>
                  <td className="px-4 py-2 text-gray-900 text-left align-middle">{cvLang.name}</td>
                  <td className={`px-4 py-2 text-gray-900 font-semibold text-left align-middle ${cvLang.status ? "text-green-600" : "text-red-600"}`}>
                    {cvLang.status ? "active" : "inactive"}
                  </td>
                  <td className="px-4 py-2 flex gap-[10px] items-center">
                    <button
                      className="rounded p-3 bg-red-700 text-white w-[80px] h-[40px]"
                      onClick={() => {
                        setLanguageToEdit(cvLang);
                        setFormData(cvLang); // Populate the form for editing
                        setIsEditModalOpen(true);
                      }}
                    >
                      Sửa
                    </button>
                    <button
                      className="px-4 py-2 bg-gray-300 text-white rounded hover:bg-gray-500"
                      onClick={() => {
                        setLanguageToDelete(cvLang);
                        setIsDeleteModalOpen(true);
                      }}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex justify-center mt-4">
            {Array.from({ length: Math.ceil(cvLanguages.length / usersPerPage) }, (_, index) => (
              <button
                key={index}
                onClick={() => handlePageChange(index + 1)}
                className={`px-3 py-1 mx-1 ${index + 1 === currentPage ? "bg-red-600 text-white" : "bg-gray-200"}`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {/* Modal for Delete Confirmation */}
          {isDeleteModalOpen && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
                <h2 className="text-xl font-semibold mb-4">Xác nhận xóa</h2>
                <p>
                  Bạn có chắc chắn muốn xóa ngôn ngữ "{languageToDelete?.name}"
                  không?
                </p>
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

          {/* Modal for Edit */}
          {isEditModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
                <h2 className="text-xl font-semibold mb-4">Sửa Ngôn ngữ</h2>
                <form onSubmit={handleEdit}>
                  <div className="mb-4">
                    <label
                      htmlFor="code"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Mã
                    </label>
                    <input
                      id="code"
                      type="text"
                      name="code"
                      value={formData.code}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Tên
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div className="mb-4 flex items-center">
                    <input
                      id="status"
                      type="checkbox"
                      name="status"
                      checked={formData.status}
                      onChange={handleCheckboxChange}
                      className="mr-2"
                    />
                    <label
                      htmlFor="status"
                      className="text-sm font-medium text-gray-700"
                    >
                      Trạng thái
                    </label>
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

          {/* Modal for Add */}
          {isAddModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
                <h2 className="text-xl font-semibold mb-4">Thêm Ngôn ngữ</h2>
                <form onSubmit={handleAdd}>
                  <div className="mb-4">
                    <label
                      htmlFor="code"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Mã
                    </label>
                    <input
                      id="code"
                      type="text"
                      name="code"
                      value={formData.code}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Tên
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div className="mb-4 flex items-center">
                    <input
                      id="status"
                      type="checkbox"
                      name="status"
                      checked={formData.status}
                      onChange={handleCheckboxChange}
                      className="mr-2"
                    />
                    <label
                      htmlFor="status"
                      className="text-sm font-medium text-gray-700"
                    >
                      Trạng thái
                    </label>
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
                      className="px-4 py-2 bg-red-300 text-white rounded hover:bg-red-800"
                    >
                      Thêm
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
