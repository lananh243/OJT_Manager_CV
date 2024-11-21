import React, { useEffect, useState } from "react";
import MenuAdmin from "../../components/MenuAdmin";
// import HeaderAdmin from "../../components/HeaderAdmin";
import axios from "axios";
import type { User } from "../../interface/user/user";
import FormAddUser from "./FormAddUser";
import FormEditUser from "./FormEditUser";

export default function User() {
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5; // số người dùng hiển thị mỗi trang
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  // const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  // sửa
  const [userToEdit, setUserToEdit] = useState<User | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false); // Modal delete state
  const [userToDelete, setUserToDelete] = useState<User | null>(null); // User to delete
  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };
  const [searchTerm, setSearchTerm] = useState<string>(""); // Lưu giá trị tìm kiếm
  // const filteredUsers = users.filter((user) => {
  //   const emailName = user.email?.split('@')[0]; // Lấy phần trước dấu @
  //   return emailName?.toLowerCase().includes(searchTerm.toLowerCase());
  // });



  // sắp xếp
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | null>(null); // 'asc' = tăng dần, 'desc' = giảm dần
  const filteredUsers = users
    .filter((user) => {
      const emailName = user.email?.split('@')[0]; // Lấy phần trước dấu @
      return emailName?.toLowerCase().includes(searchTerm.toLowerCase());
    })
    .sort((a, b) => {
      if (!a.createAt || !b.createAt) return 0;
      if (sortOrder === "asc") {
        return new Date(a.createAt).getTime() - new Date(b.createAt).getTime();
      } else if (sortOrder === "desc") {
        return new Date(b.createAt).getTime() - new Date(a.createAt).getTime();
      }
      return 0;
    });

  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);



  useEffect(() => {
    axios
      .get("http://localhost:8080/users")
      .then((response) => setUsers(response.data))
      .catch((error) => console.error("Error fetching users:", error));
  }, []);

  //thêm 
  const handleAddUser = (newUser: User) => {
    axios
      .post("http://localhost:8080/users", newUser)
      .then((response) => {
        setUsers([...users, response.data]);
      })
      .catch((error) => console.error("Error adding user:", error));
  };

  // xóa user
  const openDeleteModal = (user: User) => {
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setUserToDelete(null);
  };

  const confirmDeleteUser = () => {
    if (userToDelete) {
      axios
        .delete(`http://localhost:8080/users/${userToDelete.id}`)
        .then(() => {
          setUsers(users.filter((user) => user.id !== userToDelete.id));
          closeDeleteModal();
        })
        .catch((error) => console.error("Error deleting user:", error));
    }
  };

  // sửa user
  const handleEditClick = (user: User) => {
    setUserToEdit(user);
    setIsEditModalOpen(true);
  };

  const handleEditSave = (editedUser: User) => {
    axios
      .put(`http://localhost:8080/users/${editedUser.id}`, editedUser)
      .then(() => {
        setUsers(
          users.map((user) => (user.id === editedUser.id ? editedUser : user))
        );
        setIsEditModalOpen(false);
        setUserToEdit(null);
      })
      .catch((error) => console.error("Error updating user:", error));
  };

  const toggleUserStatus = (user: User) => {
    // Xác định kiểu mới của status
    const newStatus: 'active' | 'inactive' = user.status === 'active' ? 'inactive' : 'active';
  
    const updatedUser: User = { ...user, status: newStatus };
  
    // Optimistic UI: cập nhật ngay giao diện
    setUsers((prevUsers) =>
      prevUsers.map((u) => (u.id === user.id ? updatedUser : u))
    );
  
    // Gửi yêu cầu cập nhật trạng thái
    axios
      .put(`http://localhost:8080/users/${user.id}`, updatedUser)
      .then(() => {
        console.log(`User ${user.id} status updated to ${newStatus}`);
      })
      .catch((error) => {
        console.error('Error updating user status:', error);
        // Rollback trạng thái nếu xảy ra lỗi
        setUsers((prevUsers) =>
          prevUsers.map((u) =>
            u.id === user.id ? { ...u, status: user.status } : u
          )
        );
      });
  };
  

  return (
    <div className="flex ">
      <div>
        <MenuAdmin></MenuAdmin>
      </div>

      <div className="w-screen ">
        {/* <HeaderAdmin></HeaderAdmin> */}
        <br />
        <div className="p-7">
          <div className="flex justify-between">
            <h1 className="text-3xl font-bold mb-4">Quản lí người dùng</h1>
            <input
              type="text"
              placeholder="Tìm kiếm người dùng..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-red-300 ml-[190px] h-[40px]"
            />
            {/* sắp xếp theo ngày createAt */}
            <select
              value={sortOrder || ""}
              onChange={(e) =>
                setSortOrder(e.target.value === "asc" ? "asc" : e.target.value === "desc" ? "desc" : null)
              }
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-red-300 ml-2 h-[40px]"
            >
              <option value="">Sắp xếp</option>
              <option value="asc">Tăng dần</option>
              <option value="desc">Giảm dần</option>
            </select>
            <button
              className="bg-red-600 text-white font-semibold p-[7px] rounded h-[40px]"
              onClick={() => setIsModalOpen(true)}
            >
              Thêm người dùng
            </button>
          </div>
          {/* <br /> */}
          <div className="bg-red-700 w-full h-[1px]"></div>
          <br />
          <table
            border={1}
            className=" border border-1 w-full h-[60px]shadow-md rounded-lg  border-gray-200 "
          >
            <thead>
              <tr className="bg-[#FFF6F7] text-gray-700">
                <td className="px-4 py-3 text-left font-semibold text-[#AB1F24] ">
                  ID
                </td>
                <td className="px-4 py-3 text-left font-semibold text-[#AB1F24] ">
                  | Email
                </td>
                <td className="px-4 py-3 text-left font-semibold text-[#AB1F24] ">
                  | Giới tính
                </td>
                <td className="px-4 py-3 text-left font-semibold text-[#AB1F24] ">
                  | Điện thoại
                </td>
                <td className="px-4 py-3 text-left font-semibold text-[#AB1F24] ">
                  | Địa chỉ
                </td>
                <td className="px-4 py-3 text-left font-semibold text-[#AB1F24] ">
                  | Ngày tạo
                </td>
                <td className="px-4 py-3 text-left font-semibold text-[#AB1F24] ">
                  | Hành động
                </td>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((user: User) => (
                <tr key={user.id} className=" border-t border-gray-200 hover:bg-gray-100  ">
                  <td className="px-4 py-4 text-gray-900">
                    {user.id || "không xác định"}
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                    {user.email || "không xác định"}
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                    {user.gender || "không xác định"}
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                    {user.phone || "không xác định"}
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                    {user.address || "không xác định"}
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                    {user.createAt
                      ? new Date(user.createAt).toLocaleDateString("vi-VN", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })
                      : "không xác định"}
                  </td>

                  <td className="flex  gap-[10px] text-gray-900">
                    <button
                      className="rounded p-3 bg-red-700 text-white w-[80px] h-[40px]  "
                      onClick={() => handleEditClick(user)}
                    >
                      Sửa
                    </button>
                    <button
                      className="rounded p-3 bg-red-100  w-[80px] h-[40px]"
                      onClick={() => openDeleteModal(user)}
                    >
                      Xóa
                    </button>
                    <button
                      className={`rounded p-3 w-[80px] h-[40px] ${user.status === "active" ? "bg-gray-300" : "bg-blue-200 text-white"
                        }`}
                      onClick={() => toggleUserStatus(user)}
                    >
                      {user.status === "active" ? "Khóa" : "Mở khóa"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-center mt-[-10px]">
          {Array.from(
            { length: Math.ceil(users.length / usersPerPage) },
            (_, index) => (
              <button
                key={index}
                onClick={() => handlePageChange(index + 1)}
                className={`px-3 py-1 mx-1 ${index + 1 === currentPage
                  ? "bg-red-600 text-white"
                  : "bg-gray-200"
                  }`}
              >
                {index + 1}
              </button>
            )
          )}
        </div>
      </div>
      {/* form add user */}
      <FormAddUser
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddUser={handleAddUser}
        existingUsers={users} // Truyền danh sách người dùng hiện tại
      />

      {/* Modal xác nhận xóa */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Xác nhận xóa người dùng</h2>
            <p className="mb-4">
              Bạn có chắc chắn muốn xóa người dùng {userToDelete?.email}?
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
              >
                Hủy
              </button>
              <button
                onClick={confirmDeleteUser}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}

      {/* form edit */}
      <FormEditUser
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleEditSave}
        user={userToEdit}
      />
    </div>
  );
}
