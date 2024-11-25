import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  addDataCompanies,
  getAllCompanies,
} from "@/services/companies.service";
import { addEnterprise, getEnterprise } from "@/services/enterprise.service";
import MenuBusiness from "../../components/MenuBusiness";
import { Company } from "@/interface/company/Company";
import Footer from "@/components/Footer";

export default function HomepageBusiness() {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // State quản lý dữ liệu form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    taxCode: "",
    size: "",
    img: null,
  });
  
  const getCompanies = useSelector((state: any) => state.companies.companies);
  const getEnterprises = useSelector(
    (state: any) => state.enterprised.enterprise
  );

  const userLocal = localStorage.getItem("user");
  const getAccount = userLocal ? JSON.parse(userLocal) : {};

  // Tìm enterprise của user hiện tại
  const findCompany = getEnterprises?.find(
    (item: any) => item.userId === getAccount.id
  );

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  // Hàm cập nhật giá trị cho các trường input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Xử lý thêm công ty
  const handleClickCompany = async () => {
    const newCompany = {
      ...formData,
      enterpriseId: findCompany?.id,
      verifyCompany: "",
      status: "Pending",
    };

    console.log(newCompany);

    await dispatch(addDataCompanies(newCompany));
    toggleModal(); // Đóng modal
  };

  useEffect(() => {
    dispatch(getAllCompanies());
    dispatch(getEnterprise());
  }, [dispatch]);

  return (
    <>
      <div className="flex">
        <MenuBusiness />

        <div className="bg-gray-100 w-full p-6">
          <div>
            <div className="flex justify-between">
              <div>
                <h1 className="text-xl font-semibold mb-4">
                  Danh sách Doanh nghiệp
                </h1>
                <p className="text-gray-600 mb-6">
                  Hãy xem và cập nhật doanh nghiệp của bạn.
                </p>
              </div>

              <button
                onClick={toggleModal}
                className="flex items-center ml-[450px] bg-red-200 text-red-700 w-[215px] h-[48px] px-4 rounded"
              >
                <img
                  src="../src/assets/icons/icon6.png"
                  alt="Add Icon"
                  className="mr-2"
                />
                Thêm Doanh nghiệp
              </button>
            </div>

            <table className="min-w-full border-collapse rounded-2xl">
              <thead>
                <tr className="bg-red-100">
                  <th className="border px-4 py-2 text-left text-red-700 font-medium">
                    STT
                  </th>
                  <th className="border px-4 py-2 text-left text-red-700 font-medium">
                    Tên Doanh nghiệp
                  </th>
                  <th className="border px-4 py-2 text-left text-red-700 font-medium">
                    Trạng thái
                  </th>
                  <th className="border px-4 py-2 text-left text-red-700 font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {getCompanies.map((item: any, index: number) => (
                  <tr key={item.id} className="hover:bg-gray-100">
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2 text-[16px]">{item.name}</td>
                    <td className="px-4 py-2">
                      <span className="inline-block px-3 py-1 text-sm font-semibold text-black bg-gray-300 rounded-full">
                        {item.status || "Chờ xác nhận"}
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      {item.status === "Approved" ? (
                        <Link to={`/recruitmentNew/${item.id}`}>
                          <div className="flex items-center gap-[8px] text-black">
                            Xem chi tiết
                            <img
                              src="../src/assets/icons/icon7.png"
                              alt="Icon"
                              className="ml-1"
                            />
                          </div>
                        </Link>
                      ) : (
                        <div></div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white w-[400px] p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Thêm Doanh Nghiệp</h2>
            <hr className="mb-6" />

            {/* Các trường input */}
            {[
              { label: "Tên Doanh nghiệp", name: "name", type: "text" },
              { label: "Email", name: "email", type: "text" },
              { label: "Địa chỉ", name: "address", type: "text" },
              { label: "Số điện thoại", name: "phone", type: "text" },
              { label: "Mã số thuế", name: "taxCode", type: "text" },
              { label: "Quy mô", name: "size", type: "text" },
            ].map((item) => (
              <div key={item.name} className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor={item.name}
                >
                  {item.label}
                </label>
                <input
                  id={item.name}
                  name={item.name}
                  type={item.type}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-red-500"
                  placeholder={item.label}
                />
              </div>
            ))}

            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="img"
              >
                Hình ảnh
              </label>
              <input
                id="img"
                name="img"
                type="file"
                onChange={(e: any) =>
                  setFormData((prev) => ({
                    ...prev,
                    img: e.target.files[0],
                  }))
                }
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={toggleModal}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md"
              >
                Hủy
              </button>
              <button
                onClick={handleClickCompany}
                className="bg-red-700 text-white px-4 py-2 rounded-md"
              >
                Thêm Doanh Nghiệp
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer/>
    </>
  );
}
