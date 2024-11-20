import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MenuAdmin from "../../components/MenuAdmin";
import HeaderAdmin from "../../components/HeaderAdmin";

export default function CompanyManager() {
  const [companies, setCompanies] = useState<any>([]); 
  const [isModalOpen, setIsModalOpen] = useState(false); 
  const [newCompanyName, setNewCompanyName] = useState(""); 

  // Fetch companies from the backend
  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:8080/companies");
      setCompanies(response.data); // Set companies list
    } catch (error) {
      console.error("Error fetching companies:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const navigate = useNavigate();
  const handleUser = () => {
    navigate("/admin/user");
  };
  const handleCompany = () => {
    navigate("/admin/company-manager");
  };

  // Function to add a new company
  const handleAddCompany = async () => {
    if (newCompanyName.trim() === "") {
      alert("Please enter a valid company name");
      return;
    }
    try {
      const response = await axios.post("http://localhost:8080/companies", {
        name: newCompanyName,
        status: "Pending", // Default status for new companies
      });
      setCompanies([...companies, response.data]); // Update the company list
      setIsModalOpen(false); // Close the modal after submission
      setNewCompanyName(""); // Clear the input field
    } catch (error) {
      console.error("Error adding company:", error);
    }
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="w-[250px] h-screen bg-red-600 p-4">
        <img
          className="w-[200px] h-[50px] bg-white p-2 mx-auto rounded-lg"
          src="../src/assets/images/Logo.png"
          alt="Logo"
        />
        <hr className="my-4 border-gray-300" />
        <ul className="flex flex-col gap-4 text-white">
          <li
            onClick={handleUser}
            className="p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white hover:text-black w-[250px] cursor-pointer"
          >
            Người dùng
          </li>
          <li className="p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white hover:text-black w-[250px] cursor-pointer">
            CV
          </li>
          <li
            onClick={handleCompany}
            className="p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white hover:text-black w-[250px] cursor-pointer"
          >
            Doanh nghiệp
          </li>
          <li className="p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white hover:text-black w-[250px] cursor-pointer">
            Công việc
          </li>
          <li className="p-[5px] rounded-[10px] font-semibold text-white text-[20px] hover:bg-white hover:text-black w-[250px] cursor-pointer">
            Chứng chỉ
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 bg-gray-100 min-h-screen">
        <HeaderAdmin />
        <h1 className="text-3xl font-bold mb-4">Danh sách Doanh nghiệp</h1>
        <p className="text-gray-600 mb-6">Hãy xem và cập nhật doanh nghiệp của bạn.</p>

        {/* Button to open modal */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#FFF6F7] text-[#AB1F24] text-[16px] font-bold px-6 py-2 rounded-lg mb-4 hover:bg-red-600 flex items-center gap-2 ml-auto"
        >
          <img
            src="../src/assets/icons/add-circle.svg"
            alt="Add Icon"
            className="w-5 h-5"
          />
          Thêm Doanh nghiệp
        </button>

        {/* Modal for adding a new company */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
              <h2 className="text-xl font-semibold mb-4">Thêm Doanh Nghiệp</h2>
              <input
                type="text"
                value={newCompanyName}
                onChange={(e) => setNewCompanyName(e.target.value)}
                placeholder="Tên Doanh nghiệp"
                className="w-full p-2 border rounded mb-4"
              />
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded"
                >
                  Hủy
                </button>
                <button
                  onClick={handleAddCompany}
                  className="px-4 py-2 bg-red-600 text-white rounded"
                >
                  Thêm Doanh nghiệp
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Table displaying companies */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg border border-gray-200">
            <thead>
              <tr className="bg-[#FFF6F7] text-gray-700">
                <th className="px-6 py-3 text-left font-semibold">STT</th>
                <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]">
                  | Tên Doanh nghiệp
                </th>
                <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]">
                  | Trạng thái
                </th>
                <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]">
                  | Action
                </th>
              </tr>
            </thead>
            <tbody>
              {companies.map((company:any, index:number) => (
                <tr key={index} className="border-t border-gray-200">
                  <td className="px-6 py-4 text-gray-900">{index + 1}</td>
                  <td className="px-6 py-4 text-gray-900">{company.name}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        company.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {company.status === "Approved" ? "Đã xác nhận" : "Chờ xác nhận"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-blue-600 font-semibold cursor-pointer hover:text-blue-800">
                    Xem chi tiết →
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
