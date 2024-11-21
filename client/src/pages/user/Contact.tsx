import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Contact() {
  return (
    <>
      <div>
        <Header />
        {/* Banner Section */}
        <div className="relative">
          <img
            src="../src/assets/images/Banner2.png"
            className="w-full h-full "
            alt="Banner"
          />
        </div>
        <div className="text-center py-[94px]">
          <h2 className="uppercase font-bold text-[32px]">
            kết nối với chúng tôi
          </h2>
          <p className="text-md text-[24px]">
            kết nối với Rikkei Jobs để gia tăng việc làm{" "}
          </p>
        </div>
        <img
          src="../src/assets/images/Decor.png"
          className="absolute left-0 top-48 mt-[295px] w-[750px] h-[543px] "
          alt="Decor"
        />
        <div className="relative mt-[-100px] flex justify-center items-center">
          {/* Decor and Images Section */}

          {/* Image Container */}
          <div className="flex gap-4 mt-[100px]">
            <div className="space-y-6 p-4 ">
              <div className="rounded-md p-4">
                <div className="pl-3 border-l-4 border-l-red-500">
                  <p className="text-[12px] text-[#676767]">Trụ sở chính</p>
                  <h2 className="text-[18px] font-bold mb-2">Hà Nội</h2>
                </div>
                <p className="text-sm mb-2 flex items-center">
                  <img
                    src="../src/assets/icons/Featured icon.svg"
                    alt=""
                    className="h-4 mr-2"
                  />
                  <strong>Trụ sở:</strong> Tầng 21, Tòa nhà Handico, Đ.Phạm
                  Hùng, Q.Nam Từ Liêm, Hà Nội, Việt Nam
                </p>
                <p className="text-sm mb-2 flex items-center">
                  <img
                    src="../src/assets/icons/Featured icon (1).svg"
                    alt=""
                    className="h-4 mr-2"
                  />
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:tuyendung@rikkeijobs.com"
                    className="text-blue-500 underline"
                  >
                    tuyendung@rikkeijobs.com
                  </a>
                </p>
                <p className="text-sm flex items-center">
                  <img
                    src="../src/assets/icons/Featured icon (2).svg"
                    alt=""
                    className="h-4 mr-2"
                  />
                  <strong>Điện thoại:</strong> (+84) 243-6231-685
                </p>
              </div>
              <div className="rounded-md p-4">
                <div className="pl-3 border-l-4 border-l-red-500">
                  <p className="text-[12px] text-[#676767]">Văn phòng</p>
                  <h2 className="text-[18px] font-bold mb-2">Hồ Chí Minh </h2>
                </div>
                <p className="text-sm mb-2 flex items-center">
                  <img
                    src="../src/assets/icons/Featured icon.svg"
                    alt=""
                    className="h-4 mr-2"
                  />
                  <div className="flex-col">
                    <b>Trụ sở:</b> Tòa nhà Đàm Bảo An Toàn Hàng Hải phía Nam Số
                    42 đường Tự Cường,{" "}
                    <p>
                      phường 4, Quận Tân Bình, thành phố Hồ Chí Minh, Việt Nam
                    </p>
                  </div>
                </p>
                <p className="text-sm mb-2 flex items-center">
                  <img
                    src="../src/assets/icons/Featured icon (1).svg"
                    alt=""
                    className="h-4 mr-2"
                  />
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:tuyendung.hcm@rikkeijobs.com"
                    className="text-blue-500 underline"
                  >
                    tuyendung.hcm@rikkeijobs.com
                  </a>
                </p>
                <p className="text-sm flex items-center">
                  <img
                    src="../src/assets/icons/Featured icon (2).svg"
                    alt=""
                    className="h-4 mr-2"
                  />
                  <strong>Điện thoại:</strong> (+84) 243-8766-276
                </p>
              </div>

              <div className="rounded-md p-4">
                <div className="pl-3 border-l-4 border-l-red-500">
                  <p className="text-[12px] text-[#676767]">Văn Phòng</p>
                  <h2 className="text-[18px] font-bold mb-2">Đà Nẵng</h2>
                </div>
                <p className="text-sm mb-2 flex items-center">
                  <img
                    src="../src/assets/icons/Featured icon.svg"
                    alt=""
                    className="h-4 mr-2"
                  />
                  <strong>Trụ sở:</strong> Tầng 11 Tòa nhà Thông Tấn Xã Việt
                  Nam, 81 Quang Trung, Q. Hải Châu, ĐN
                </p>
                <p className="text-sm mb-2 flex items-center">
                  <img
                    src="../src/assets/icons/Featured icon (1).svg"
                    alt=""
                    className="h-4 mr-2"
                  />
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:tuyendung.dn@rikkeijobs.com"
                    className="text-blue-500 underline"
                  >
                    tuyendung.dn@rikkeijobs.com
                  </a>
                </p>
                <p className="text-sm flex items-center">
                  <img
                    src="../src/assets/icons/Featured icon (2).svg"
                    alt=""
                    className="h-4 mr-2"
                  />
                  <strong>Điện thoại:</strong> (+84) 23 696 268 5
                </p>
              </div>
              <div className="rounded-md p-4">
                <div className="pl-3 border-l-4 border-l-red-500">
                  <p className="text-[12px] text-[#676767]">Văn phòng</p>
                  <h2 className="text-[18px] font-bold mb-2">Nhật Bản</h2>
                </div>
                <p className="text-sm mb-2 flex items-center">
                  <img
                    src="../src/assets/icons/Featured icon.svg"
                    alt=""
                    className="h-4 mr-2"
                  />
                  <strong>Trụ sở:</strong>3F, Tamachi 16th Fujishima Building,
                  4-13-4 Shiba, Minato-ku, Tokyo, Japan
                </p>
                <p className="text-sm mb-2 flex items-center">
                  <img
                    src="../src/assets/icons/Featured icon (1).svg"
                    alt=""
                    className="h-4 mr-2"
                  />
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:tuyendung.hcm@rikkeijobs.com"
                    className="text-blue-500 underline"
                  >
                    tuyendung.hcm@rikkeijobs.com
                  </a>
                </p>
                <p className="text-sm flex items-center">
                  <img
                    src="../src/assets/icons/Featured icon (2).svg"
                    alt=""
                    className="h-4 mr-2"
                  />
                  <strong>Điện thoại:</strong> (+81) 3-6435-0754
                </p>
              </div>
            </div>

            <img
              src="../src/assets/images/DTA.png"
              className="w-[588px] h-[800px] rounded-[20px]"
              alt="DTA"
            />
          </div>
        </div>
      </div>{" "}
      <br /> <br /> <br />
      <Footer></Footer>
    </>
  );
}
