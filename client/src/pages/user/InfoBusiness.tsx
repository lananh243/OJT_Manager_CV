import HeaderCompany from "../../components/HeaderCompany";
import Footer from "../../components/Footer";

export default function InfoBusiness() {
  return (
    <>
      <HeaderCompany />
      <div className="flex">
        <div className="flex">
          <div className="w-[402px] h-[720px] border border-#F4F4F4-50 pt-[24px] px-[32px]">
            <div className="border-none w-[338px] h-[392px]">
              <div className="flex gap-[12px] ">
                <img src="../src/assets/images/Dropdown.png" />
                <div>
                  <h1 className="font-bold text-lg">
                    Công ty TNHH Rikkei Education
                  </h1>
                  <p className="text-gray-400">rikkeiedu123@gmail.com</p>
                </div>
              </div>
              <br />
              <hr />
              <div className="border-none w-[338px] h-[392px] pt-[24px]">
                <div className="flex gap-[12px]">
                  <img
                    className="w-[20px] h-[20px]"
                    src="../src/assets/icons/icon1.png"
                    alt=""
                  />
                  <h1 className="text-gray-900 font-semibold text-[16px]">
                    Thông tin doanh nghiệp
                  </h1>
                </div>
                <br />
                <br />
                <div className="flex gap-[12px]">
                  <img
                    className="w-[20px] h-[20px]"
                    src="../src/assets/icons/note-2.png"
                    alt=""
                  />
                  <h1 className="text-gray-900 font-semibold text-[16px]">
                    Tin tuyển dụng
                  </h1>
                </div>
                <br />
                <br />
                <div className="flex gap-[12px]">
                  <img src="../src/assets/icons/icon3.png" alt="" />
                  <h1 className="text-gray-900 font-semibold text-[16px]">
                    Lịch Phỏng Vấn
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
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
