import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Header from "@/components/Header";
import MenuEnterprise from "@/components/MenuEnterprise";
import { getAllCompanies, updateCompany } from "@/services/companies.service";

export default function EditInfoBusiness() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const [edit, setEdit] = useState({
    id: 0,
    enterpiseId: 0,
    email: "",
    address: "",
    phone: "",
    verifyCompany: "",
    taxCode: "",
    size: 0,
    img: "",
    name: "",
    status: "Pending",
  });

  const getList = useSelector((state: any) => state.companies.companies);

  // Tìm company theo ID và cập nhật state edit
  useEffect(() => {
    dispatch(getAllCompanies());
  }, [dispatch]);

  useEffect(() => {
    const findCompany = getList.find((items: any) => items.id === Number(id));
    if (findCompany) {
      setEdit({
        ...findCompany,
        address: findCompany.address.join(", "), // Chuyển mảng thành chuỗi để hiển thị
      });
    }
  }, [id, getList]);

  // Submit cập nhật thông tin
  const handleClick = async () => {
    const updateData = {
      ...edit,
      address: edit.address.split(",").map((item) => item.trim()), // Chuyển chuỗi thành mảng trước khi gửi
    };
    await dispatch(updateCompany(updateData));
    alert("Cap nhat thanh cong");
    navigate(`/infor-business/${id}`)
  };
  // cancel huy
  const handleCancel=()=>{
    navigate(`/infor-business/${id}`)
  }

  // Xử lý thay đổi input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEdit({
      ...edit,
      [name]: value,
    });
  };

  return (
    <>
      <Header />
      <div className="flex">
        <MenuEnterprise />
        <div className="flex-1 bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Cập nhật thông tin cá nhân
          </h2>

          <div className="flex gap-44 mb-6">
            <div className="relative">
              <img
                className="h-32 w-32 rounded-full"
                src="../src/assets/images/avatar.png"
                alt="Profile"
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Tên công ty
                </label>
                <input
                  onChange={handleChange}
                  type="text"
                  name="name"
                  value={edit.name}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Mã số thuế
                </label>
                <input
                  onChange={handleChange}
                  type="text"
                  name="taxCode"
                  value={edit.taxCode}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  onChange={handleChange}
                  type="email"
                  name="email"
                  value={edit.email}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Quy mô công ty
                </label>
                <input
                  onChange={handleChange}
                  type="number"
                  name="size"
                  value={edit.size}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Số điện thoại
                </label>
                <input
                  onChange={handleChange}
                  type="tel"
                  name="phone"
                  value={edit.phone}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Địa chỉ
                </label>
                <input
                  onChange={handleChange}
                  type="text"
                  name="address"
                  value={edit.address}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-4">
            <button
            onClick={handleCancel} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md text-sm font-medium">
              Hủy
            </button>
            <button
              onClick={handleClick}
              className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Cập nhật
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
