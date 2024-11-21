import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useDispatch, useSelector } from "react-redux";
import MenuBusiness from "../../components/MenuBusiness";
import { Link } from "react-router-dom";
import {
  addDataCompanies,
  getAllCompanies,
} from "@/services/companies.service";
import { addEnterprise, getEnterprise } from "@/services/enterprise.service";

export default function HomepageBusiness() {
  const dispatch = useDispatch();
  const [company, setCompany] = useState<string>("");
  const getCompanies = useSelector((state: any) => state.companies.companies);
  const getEnterprises = useSelector(
    (state: any) => state.enterprised.enterprise
  );
  console.log(getCompanies);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [companyName, setCompanyName] = useState("");

  // Function to toggle modal visibility
  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  // Function to handle company name input
  const handleCompanyNameChange = (e: any) => {
    setCompanyName(e.target.value);
  };
  // add
  const handleClickCompany = async () => {
    const newCompany = {
      email: "",
      enterpriseId: findCompany.id,
      address: [],
      phone: "",
      verifyCompany: "",
      taxCode: "",
      size: 1,
      img: "",
      name: company,
      status: "Pending",
    };
    await dispatch(addDataCompanies(newCompany));
    //close
    toggleModal();
  };

  const getAccount = JSON.parse(localStorage.getItem("user") || "{}");
  //find enterprise
  const findCompany = getEnterprises.find(
    (item: any) => item.userId === getAccount.id
  );
  console.log(findCompany);

  useEffect(() => {
    dispatch(getAllCompanies());
    dispatch(getEnterprise());
  }, [dispatch]);

  return (
    <>
      <Header />
      <div className="flex">
        <MenuBusiness />

        <div className="bg-gray-100 w-full p-6">
          <div>
            <div className=" flex justify-between">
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

            <table className="min-w-full border-collapse  rounded-2xl ">
              <thead>
                <tr className="bg-red-100">
                  <th className="border  px-4 py-2 text-left text-red-700 font-medium">
                    STT
                  </th>
                  <th className="borderpx-4 py-2 text-left text-red-700 font-medium">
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
                {/* <!-- Sample Row --> */}
                {getCompanies.map((item: any, index: any) => (
                  <tr className="hover:bg-gray-100">
                    <td className=" px-4 py-2">{index + 1}</td>
                    <td className=" px-4 py-2 text-[16px]">{item.name}</td>
                    <td className=" px-4 py-2">
                      <span className="inline-block px-3 py-1 text-sm font-semibold text-black bg-gray-300 rounded-full">
                        Chờ xác nhận
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <Link to={`/recruitmentNew/${item.id}`} >
                        {" "}
                        {/* Update to correct route */}
                        <div className="flex items-center gap-[8px] text-black">
                          Xem chi tiết
                          <span className="ml-1 material-icons">
                            <img
                              src="../src/assets/icons/icon7.png"
                              alt="Icon"
                            />
                          </span>
                        </div>
                      </Link>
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
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Tên Doanh nghiệp
            </label>
            <input
              type="text"
              onChange={(e) => setCompany(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-red-500 mb-4"
              placeholder="Công ty Cổ phần Rikkeisoft"
            />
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
                <div className="flex gap-[6px]">
                  <img src="../src/assets/icons/icon8.png" />
                  <p className="text-white">Thêm Doanh nghiệp</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </>
  );
}
