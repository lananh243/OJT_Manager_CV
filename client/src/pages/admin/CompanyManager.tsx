// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { message } from "antd";
// import { User } from "../../interface/user/user";
// import { Company } from "../../interface/company/Conpany";
// import MenuAdmin from "../../components/MenuAdmin";

// export default function CompanyManager() {
//   const [users, setUsers] = useState<User[]>([]);
//   const [companies, setCompanies] = useState<Company[]>([]);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedUserId, setSelectedUserId] = useState("");
//   const [searchKeyword, setSearchKeyword] = useState(""); // New search state
//   const [totalPages, setTotalPages] = useState<number>(0); // Thêm biến này để lưu số trang
//   const [currentPage, setCurrentPage] = useState<number>(1);
//   const [pageSize, setPageSize] = useState<number>(5);
//   const [totalRecord, setTotalRecord] = useState<number>(0);
//   // Chuyển tới trang tiếp theo
//   const handleNextPage = () => {
//     if (currentPage < totalPages) {
//       setCurrentPage((prev) => prev + 1);
//     }
//   };

//   // Quay lại trang trước
//   const handlePrevPage = () => {
//     if (currentPage > 1) {
//       setCurrentPage((prev) => prev - 1);
//     }
//   };

//   // Chọn vào trang chỉ định
//   const handleChangePage = (page: number) => {
//     setCurrentPage(page);
//   };
//   const fetchUsers = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:8080/users?_page=${currentPage}&limit=${pageSize}`
//       );
//       setUsers(response.data);
//       if (response.headers["x-total-count"]) {
//         const totalRecords = parseInt(response.headers["x-total-count"]);
//         setTotalRecord(totalRecords);
//         setTotalPages(Math.ceil(totalRecords / pageSize));
//       }
//     } catch (error) {
//       console.error("Error fetching users:", error);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const handleAddCompany = async () => {
//     try {
//       const response = await axios.post("http://localhost:8080/companies", {
//         status: "Pending",
//       });
//       await axios.patch(`http://localhost:8080/users/${selectedUserId}`, {
//         role: "enterprise",
//         enterprice: {
//           id: Math.floor(Math.random() * 10),
//           companySize: 500,
//           industry: "CNTT",
//           introduction: "",
//           websiteUrl: "",
//           businessLicense: "",
//           status: "Pending",
//         },
//       });

//       setCompanies([...companies, response.data]);
//       setIsModalOpen(false);
//       message.success("Đã thêm doanh nghiệp và cập nhật thông tin người dùng");
//       fetchUsers();
//     } catch (error) {
//       message.error("Lỗi khi thêm doanh nghiệp hoặc cập nhật người dùng");
//     }
//   }

//   const enterpriseUsers = users.filter((user:any) => user.role === "enterpise");
//   const regularUsers = users.filter((user:any) => user.role === "user");

//   const handleRemoveEnterpriseRole = async (userId: number) => {
//     try {
//       await axios.patch(`http://localhost:8080/users/${userId}`, {
//         role: "user",
//         enterprice: {},
//       });
//       message.success("Đã xóa quyền doanh nghiệp thành công");
//       fetchUsers();
//     } catch (error) {
//       console.error("Error removing enterprise role:", error);
//       message.error("Lỗi khi xóa quyền doanh nghiệp");
//     }
//   };

//   // Filtered enterprise users based on search keyword
//   const filteredEnterpriseUsers = enterpriseUsers.filter(
//     (user) =>
//       user.firstName.toLowerCase().includes(searchKeyword.toLowerCase()) ||
//       user.lastName.toLowerCase().includes(searchKeyword.toLowerCase())
//   );

//   return (
//     <div className="flex">
//       {/* Sidebar */}
//       <MenuAdmin></MenuAdmin>

//       {/* Main Content */}
//       <div className="flex-1 p-8 bg-gray-100 min-h-screen">
//         <h1 className="text-3xl font-bold mb-4">Danh sách Doanh nghiệp</h1>
//         <p className="text-gray-600 mb-6">
//           Hãy xem và cập nhật doanh nghiệp của bạn.
//         </p>
//         <div className="flex items-center justify-end mb-4">
//           <input
//             type="text"
//             onChange={(e) => setSearchKeyword(e.target.value)}
//             placeholder="Tìm kiếm"
//             className="border border-gray-300 px-4 py-2 rounded-lg w-[300px] max-w-md focus:outline-none focus:ring-2 focus:ring-[#AB1F24] transition"
//           />
//           <button
//             onClick={() => setIsModalOpen(true)}
//             className="bg-[#FFF6F7] text-[#AB1F24] text-[16px] font-bold px-6 py-2 rounded-lg hover:bg-[#AB1F24] hover:text-white flex items-center gap-2"
//             style={{ marginLeft: "10px" }}
//           >
//             <img
//               src="../src/assets/icons/add-circle.svg"
//               alt="Add Icon"
//               className="w-5 h-5"
//             />
//             Thêm Doanh nghiệp
//           </button>
//         </div>

//         {/* Modal for adding a new company */}
//         {isModalOpen && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//             <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
//               <h2 className="text-xl font-semibold mb-4">Thêm Doanh Nghiệp</h2>
//               <hr /> <br />
//               <select
//                 onChange={(e) => setSelectedUserId(e.target.value)}
//                 className="w-full p-2 border rounded mb-4"
//               >
//                 {regularUsers.map((user) => (
//                   <option key={user.id} value={user.id}>
//                     {`${user.firstName} ${user.lastName}`}
//                   </option>
//                 ))}
//               </select>
//               <div className="flex justify-end gap-2">
//                 <button
//                   onClick={() => setIsModalOpen(false)}
//                   className="px-4 py-2 bg-gray-300 rounded"
//                 >
//                   Hủy
//                 </button>
//                 <button
//                   onClick={handleAddCompany}
//                   className="px-4 py-2 bg-red-600 text-white rounded"
//                 >
//                   Thêm Doanh nghiệp
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//         {/* Table displaying enterprise users */}
//         <div className="overflow-x-auto">
//           <table className="min-w-full bg-white shadow-md rounded-lg border border-gray-200">
//             <thead>
//               <tr className="bg-[#FFF6F7] text-gray-700">
//                 <th className="px-6 py-3 text-left font-semibold">STT</th>
//                 <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]">
//                   | Tên Doanh nghiệp
//                 </th>
//                 <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]">
//                   | Tên tài khoản
//                 </th>
//                 <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]">
//                   | Giấy chứng nhận
//                 </th>
//                 <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]">
//                   | Loại hình kinh doanh
//                 </th>
//                 <th className="px-6 py-3 text-left font-semibold text-[#AB1F24]">
//                   | Xóa quyền
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredEnterpriseUsers.map((user, index) => (
//                 <tr key={index} className="border-t border-gray-200">
//                   <td className="px-6 py-4 text-gray-900">{index + 1}</td>
//                   <td className="px-6 py-4 text-gray-900">Chưa xác định</td>
//                   <td className="px-6 py-4 text-gray-900">
//                     {user.firstName} {user.lastName}
//                   </td>
//                   <td className="px-6 py-4">
//                     <span
//                       className={`px-3 py-1 rounded-full text-sm font-medium ${user.status === "active"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-gray-100 text-gray-700"
//                         }`}
//                     >
//                       {user.status === "active"
//                         ? "Đã xác nhận"
//                         : "Chờ xác nhận"}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 text-blue-600 font-semibold cursor-pointer hover:text-blue-800">
//                     {user.enterprice?.businessLicense}
//                   </td>
//                   <td className="px-6 py-4 text-gray-900">
//                     <button
//                       onClick={() => handleRemoveEnterpriseRole(user.id)}
//                       className="px-2 py-2 bg-red-600 text-white rounded"
//                     >
//                       Xóa quyền
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//           <div className="mt-12 float-end flex">
//             {Array.from({ length: totalPages }, (_, index) => (
//               <button
//                 key={index + 1}
//                 onClick={() => handleChangePage(index + 1)}
//                 className={`w-[40px] h-[40px] rounded-full ${index + 1 === currentPage
//                   ? "bg-[#F8E9EA] text-[#AB1F24]"
//                   : "text-[#919191]"
//                   }`}
//               >
//                 {index + 1}
//               </button>
//             ))}
//             <div className="flex gap-3 ml-2">
//               <button
//                 onClick={handlePrevPage}
//                 disabled={currentPage === 1}
//                 className="w-[40px] h-[40px] bg-[#F4F4F4] flex justify-center items-center rounded-full"
//               >
//                 <img src="../src/assets/images/arrow-left.svg" alt="" />
//               </button>
//               <button
//                 onClick={handleNextPage}
//                 disabled={currentPage === totalPages}
//                 className="w-[40px] h-[40px] bg-[#F4F4F4] flex justify-center items-center rounded-full"
//               >
//                 <img src="../src/assets/images/arrow-right.png" alt="" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Avatar, message } from "antd";
import MenuAdmin from "../../components/MenuAdmin";
import { Company } from "../../interface/company/Conpany";
import { Input, Button, Modal } from "antd";
import { User } from "../../interface/user/user";
import { Select } from "antd";
import { Search } from "lucide-react";

export default function CompanyManager() {
  const [users, setUsers] = useState<User[]>([]);
  // const [companies, setCompanies] = useState<Company[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [searchKeyword, setSearchKeyword] = useState(""); // New search state
  const [totalPages, setTotalPages] = useState<number>(0); // Thêm biến này để lưu số trang
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);
  const [totalRecord, setTotalRecord] = useState<number>(0);
  const [companies, setCompanies] = useState([]);

  // Chuyển tới trang tiếp theo
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  // Quay lại trang trước
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  // Chọn vào trang chỉ định
  const handleChangePage = (page: number) => {
    setCurrentPage(page);
  };
  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/users?_page=${currentPage}&limit=${pageSize}`
      );

      console.log(response.data);

      // setUsers(response.data);
      // if (response.headers["x-total-count"]) {
      //   const totalRecords = parseInt(response.headers["x-total-count"]);
      //   setTotalRecord(totalRecords);
      //   setTotalPages(Math.ceil(totalRecords / pageSize));
      // }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRemoveEnterpriseRole = async (userId: number) => {
    try {
      await axios.patch(`http://localhost:8080/users/${userId}`, {
        role: "candidate",
        enterprice: {},
      });
      message.success("Đã xóa quyền doanh nghiệp thành công");
      fetchUsers();
    } catch (error) {
      console.error("Error removing enterprise role:", error);
      message.error("Lỗi khi xóa quyền doanh nghiệp");
    }
  };

  const showModal = () => {
    Modal.warning({
      title: "Xác nhận xóa doanh nghiệp",
      content: "Bạn có chắc muốn xóa doanh nghiệp này?",
      okText: " Đồng Ý",
      cancelText: "Hủy Bỏ",
      onOk: () => {
        console.log("Đã Xóa");
      },
      onCancel: () => {
        console.log("Đã Hủy");
      },
      okCancel: true,
    });
  };
  const showMod = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <div className="flex">
      {/* Sidebar */}

      <MenuAdmin></MenuAdmin>
      {/* Main Content */}
      <div className="flex-1 p-8  min-h-screen">
        <h1 className="text-3xl font-bold mb-4">Danh sách Doanh nghiệp</h1>
        <div className="bg-red-700 w-full h-[1px]"></div>
        <br />
        <div className="flex items-center justify-end mb-4 gap-2">
          <Input
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg w-[250px] max-w-md h-10"
            placeholder="Tìm kiếm..."
          />
          <Select
            placeholder="Chọn trạng thái"
            style={{ width: 150 }}
            className="h-10"
            options={[
              { value: "", label: "Chọn trạng thái" },
              { value: "active", label: "Active" },
              { value: "inactive", label: "Inactive" },
              { value: "pending", label: "Pending" },
            ]}
          />
          <Button className="h-10 flex items-center gap-2">
            <Search className="w-4 h-5" />
            Tìm kiếm
          </Button>
        </div>

        {/* Table displaying enterprise users */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg border border-gray-200">
            <thead>
              <tr className="bg-[#FFF6F7] text-gray-700">
                <th className="px-4 py-3 text-left font-semibold w-[100px]">
                  STT
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24] ">
                  Hình ảnh
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24] ">
                  | Tên
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                  | Chủ sở hữu
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                  | Quy mô
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                  | Lĩnh vực
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                  | Địa chỉ
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                  | Trạng thái
                </th>
                <th className="px-4 py-3 text-left font-semibold text-[#AB1F24]">
                  | Hành động
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-200">
                <td className="px-4 py-4 text-gray-900">1</td>
                <td className="px-4 py-4 text-gray-900">
                  <Avatar
                    size={60}
                    src="https://dwvfu7v8wlua7.cloudfront.net/58eda692-4646-4fe0-bcb2-bff985cfc223_Logo_Color3x.png"
                  />
                </td>
                <td className="px-4 py-4 text-gray-900">Rikkei Academy</td>
                <td className="px-4 py-4">Nguyễn Văn A</td>
                <td className="px-4 py-4 font-semibold">500 - 600</td>
                <td className="px-4 py-4 text-gray-900">Giáo dục</td>
                <td className="px-4 py-4 text-gray-900">Hà Nội</td>
                <td className="px-4 py-4 text-gray-900">
                  {" "}
                  <Select
                    placeholder="Trạng thái"
                    style={{ width: 150 }}
                    className="h-10"
                    options={[
                      { value: "pending", label: "Pending" },
                      { value: "active", label: "Active" },
                      { value: "inactive", label: "Inactive" },
                    ]}
                  />
                </td>
                <td className="px-4 py-4 text-gray-900">
                  <Button onClick={showMod}>Sửa</Button> <strong />
                  <Button type="dashed" onClick={showModal}>
                    Xóa
                  </Button>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="mt-12 float-end flex">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                onClick={() => handleChangePage(index + 1)}
                className={`w-[40px] h-[40px] rounded-full ${
                  index + 1 === currentPage
                    ? "bg-[#F8E9EA] text-[#AB1F24]"
                    : "text-[#919191]"
                }`}
              >
                {index + 1}
              </button>
            ))}
            <div className="flex gap-3 ml-2">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="w-[40px] h-[40px] bg-[#F4F4F4] flex justify-center items-center rounded-full"
              >
                <img src="../src/assets/images/arrow-left.svg" alt="" />
              </button>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="w-[40px] h-[40px] bg-[#F4F4F4] flex justify-center items-center rounded-full"
              >
                <img src="../src/assets/images/arrow-right.png" alt="" />
              </button>
            </div>
          </div>
          {/* Modal sửa */}

          <Modal
            title="Chỉnh sửa doanh nghiệp"
            open={isModalOpen}
            onOk={handleOk}
            onCancel={handleCancel}
          >
            <form>
              {/* Image */}
              <label>Hình ảnh</label>
              <div className="mb-4">
                <Avatar
                  size={60}
                  src="https://dwvfu7v8wlua7.cloudfront.net/58eda692-4646-4fe0-bcb2-bff985cfc223_Logo_Color3x.png"
                />
              </div>

              {/* Name */}
              <label>Tên</label>
              <Input placeholder="Tên công ty" className="mb-4" />

              {/* Owner */}
              <label>Chủ sở hữu</label>
              <Input placeholder="Tên chủ sở hữu" className="mb-4" />

              {/* Scale */}
              <label>Quy mô</label>
              <Input placeholder="Ví dụ: 500 - 600" className="mb-4" />

              {/* Field */}
              <label>Lĩnh vực</label>
              <Input placeholder="Lĩnh vực hoạt động" className="mb-4" />

              {/* Address */}
              <label>Địa chỉ</label>
              <Input placeholder="Địa chỉ" className="mb-4" />

              {/* Status */}
              <label>Trạng thái</label>
              <Select
                placeholder="Chọn trạng thái"
                className="mb-4"
                style={{ width: "100%" }}
                options={[
                  { value: "active", label: "Active" },
                  { value: "inactive", label: "Inactive" },
                  { value: "pending", label: "Pending" },
                ]}
              />
            </form>
          </Modal>
        </div>
      </div>
    </div>
  );
}
