import HeaderCompany from "../../components/HeaderCompany";
import Footer from "../../components/Footer";
import MenuEnterprise from "@/components/MenuEnterprise";
import { getAllCompanies } from "@/services/companies.service";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Header from "@/components/Header";

export default function InfoBusiness() {
  const handleClick = (id: number) => {
    navigate(`/editinfo-business/${id}`);
  };
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  console.log(id);

  const getList = useSelector((state: any) => state.companies.companies);
  console.log(getList);

  useEffect(() => {
    dispatch(getAllCompanies());
  }, [dispatch]);
  const findCompany = getList.find((items: any) => items.id === Number(id));
  console.log(findCompany);
  return (
    <>
      <Header/>
      <div className="flex">
        <MenuEnterprise />
        <div className="bg-gray-100 w-full flex flex-col px-[24px] pt-[32px]">
          <div className="flex items-center">
            <img
              className="w-[200px] h-[200px] object-contain mr-[24px]"
              src="../src/assets/images/Avatar.png"
              alt="Avatar"
            />
            <div>
              <div className="flex items-center px-[50px]">
                <h1 className="font-bold text-[20px]">{findCompany?.name}</h1>
                <button
                  onClick={() => handleClick(findCompany?.id)}
                  className="bg-red-100 flex w-[130px] h-[36px] items-center p-4 rounded-xl ml-4"
                >
                  <img
                    src="../src/assets/icons/edit-2.png"
                    className="w-4 h-4 mr-2"
                    alt="Edit icon"
                  />{" "}
                  <p className="text-red-700">Chỉnh sửa</p>
                </button>
              </div>

              <div className="mt-4 flex gap-[120px] px-[50px] pt-[20px]">
                <div className="">
                  <p className="font-bold">Mã số thuế:</p>
                  <p>{findCompany?.taxCode}</p>
                  <br></br>
                  <p className="font-bold">Lĩnh vực hoạt động:</p>
                  <p>Giáo dục</p>
                  <br></br>
                  <p className="font-bold">Số điện thoại:</p>
                  <p>{findCompany?.phone}</p>
                  <br></br>
                </div>
                <div>
                  <p className="font-bold">Email:</p>
                  <p>{findCompany?.email}</p>
                  <br></br>
                  <p className="font-bold">Quy mô công ty:</p>
                  <p>{findCompany?.size}</p>
                  <br></br>
                  <p className="font-bold">Địa chỉ:</p>
                  <p>{findCompany?.address}</p>
                  <br></br>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
