import HeaderCompany from "../../components/HeaderCompany";
import Footer from "../../components/Footer";
import MenuEnterprise from "@/components/MenuEnterprise";

export default function InfoBusiness() {
  return (
    <>
      <HeaderCompany />
      <div className="flex">
        <MenuEnterprise/>
        <div className="bg-gray-100 w-full flex flex-col px-[24px] pt-[32px]">
          <div className="flex items-center">
            <img
              className="w-[200px] h-[200px] object-contain mr-[24px]"
              src="../src/assets/images/Avatar.png"
              alt="Avatar"
            />
            <div>
              <div className="flex items-center px-[50px]">
                <h1 className="font-bold text-[20px]">
                  Công ty TNHH Rikkei Education
                </h1>
                <button className="bg-red-100 flex w-[130px] h-[36px] items-center p-4 rounded-xl ml-4">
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
                  <p>0109978855</p>
                  <br></br>
                  <p className="font-bold">Lĩnh vực hoạt động:</p>
                  <p>Giáo dục</p>
                  <br></br>
                  <p className="font-bold">Số điện thoại:</p>
                  <p>0862 069 233</p>
                  <br></br>
                </div>
                <div>
                  <p className="font-bold">Email:</p>
                  <p>academy@rikkeisoft.com</p>
                  <br></br>
                  <p className="font-bold">Quy mô công ty:</p>
                  <p>50-100 nhân viên</p>
                  <br></br>
                  <p className="font-bold">Địa chỉ:</p>
                  <p>Tòa nhà sông Đà, Mỹ Đình, Nam Từ Liêm, Hà Nội</p>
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
