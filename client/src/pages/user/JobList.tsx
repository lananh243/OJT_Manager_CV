export default function JobList() {
  return (
    <div>
      <div className="w-full h-[320px] m-auto">
        <img
          src="../src/assets/images/1 - Banner.png"
          className="h-[350px]"
          alt=""
        />
      </div>
      <div className="w-[1270px] m-auto mt-[100px]">
        <div className="flex justify-between">
          <div className="w-[1070px] flex justify-between">
            <div className="relative w-[583px]">
              <input
                type="text"
                className="w-full h-[48px] pl-10 pr-20 border rounded-md"
                placeholder="Vị trí ứng tuyển"
              />
              <img
                src="../src/assets/images/Vector.svg"
                alt="icon"
                className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
              />

              <img
                src="../src/assets/images/straightLine.svg"
                alt=""
                className="pl-7 absolute top-[30px]"
              />
            </div>

            <div className="relative w-[227px]">
              <input
                type="text"
                className="w-full h-[48px] pl-10 pr-10 border rounded-md"
                placeholder="Tất cả ngành nghề"
              />

              <img
                src="../src/assets/images/briefcase.svg"
                alt="icon"
                className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
              />

              <img
                src="../src/assets/images/arrow-down.svg"
                alt="arrow"
                className="absolute top-1/2 right-3 transform -translate-y-1/2 pointer-events-none w-[20px] h-[20px]"
              />
            </div>
            <div className="relative w-[204px]">
              <input
                type="text"
                className="w-full h-[48px] pl-10 pr-10 border rounded"
                placeholder="Tất cả địa điểm"
              />

              <img
                src="../src/assets/images/location.svg"
                alt="icon"
                className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
              />

              <img
                src="../src/assets/images/arrow-down.svg"
                alt="arrow"
                className="absolute top-1/2 right-3 transform -translate-y-1/2 pointer-events-none w-[20px] h-[20px]"
              />
            </div>
          </div>

          <button className="w-[140px] h-[48px] bg-[#AB1F24] text-lg rounded-md font-semibold text-white">
            Tìm kiếm
          </button>
        </div>
        <div className="flex justify-between mt-[48px] h-[56px] ">
          <h1 className="text-2xl font-bold">Tất cả việc làm</h1>
          <div className="flex items-center">
            Sắp xếp theo :
            <div className="flex pl-4 items-center gap-6">
              <span className=" text-[#BC2228] text-lg">Mới nhất</span>
              <img
                src="../src/assets/images/arrow-down.svg"
                className=" w-[20px] h-[20px]"
                alt=""
              />
            </div>
            <div className="flex gap-2 pl-5">
              <img src="../src/assets/images/Row.jpg" alt="" />

              <img src="../src/assets/images/List.jpg" alt="" />
            </div>
          </div>
        </div>
        <hr />
        <div className="flex w-full gap-[24px]">
          <div className="mt-[24px] w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5">
            <div className="flex gap-5 ">
              <div className="w-36">
                <img src="../src/assets/images/Group1-IMG.jpg" alt="" />
              </div>
              <div className="w-full">
                <h1 className="font-semibold text-lg w-[256px]">
                  Sales IT làm việc tại Tokyo - Nagoya - Osaka
                </h1>
                <button className="w-[70px] h-[26px]  bg-[#ECFDF3] text-[#027A48] rounded-2xl mt-3 font-medium">
                  Fresher
                </button>
              </div>
            </div>
            <div className="flex gap-5 pt-4">
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/money.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] whitespace-nowrap">
                  400 - 600 man
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/JP.jpg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Nhật Bản
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/briefcase.png"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Toàn thời gian
                </p>
              </div>
            </div>
            <div className="pt-4 flex justify-between">
              <span className=" text-[#848484] font-normal text-sm whitespace-nowrap">
                Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
              </span>
              <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                <img
                  src="../src/assets/images/heart.svg"
                  alt=""
                  className="w-[16px] h-[16px]"
                />
              </button>
            </div>
          </div>
          <div className="mt-[24px] w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5">
            <div className="flex gap-5 ">
              <div className="w-36">
                <img src="../src/assets/images/Goup2-IMG.png" alt="" />
              </div>
              <div className="w-full">
                <h1 className="font-semibold text-lg w-[256px]">
                  SE/BrSE (Outsystem) làm việc tại Tokyo/Nagoya
                </h1>
                <button className="w-[62px] bg-[#EEF4FF] h-[26px] text-[#6941C6] rounded-2xl mt-3 font-medium">
                  Junior
                </button>
              </div>
            </div>
            <div className="flex gap-5 pt-4">
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/money.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] whitespace-nowrap">
                  500 - 700 man
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/JP.jpg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Nhật Bản
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/briefcase.png"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Toàn thời gian
                </p>
              </div>
            </div>
            <div className="pt-4 flex justify-between">
              <span className=" text-[#848484] font-normal text-sm whitespace-nowrap">
                Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
              </span>
              <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                <img
                  src="../src/assets/images/heart.svg"
                  alt=""
                  className="w-[16px] h-[16px]"
                />
              </button>
            </div>
          </div>
          <div className="mt-[24px] w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5">
            <div className="flex gap-5 ">
              <div className="w-36">
                <img src="../src/assets/images/Group3-IMG.png" alt="" />
              </div>
              <div className="w-full">
                <h1 className="font-semibold text-lg w-[256px]">
                  Marketing Excutive (Korea)
                </h1>
                <button className="mt-3 w-[63px] h-[26px] bg-[#FEF3F2] text-[#B42318] rounded-2xl font-medium">
                  Senior
                </button>
              </div>
            </div>
            <div className="flex gap-5 pt-4">
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/money.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] whitespace-nowrap">$1000</p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/JP.jpg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Nhật Bản
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/briefcase.png"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Toàn thời gian
                </p>
              </div>
            </div>
            <div className="pt-4 flex justify-between">
              <span className=" text-[#848484] font-normal text-sm whitespace-nowrap">
                Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
              </span>
              <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                <img
                  src="../src/assets/images/heart.svg"
                  alt=""
                  className="w-[16px] h-[16px]"
                />
              </button>
            </div>
          </div>
        </div>

        <div className="flex w-full gap-[24px]">
          <div className="mt-[24px] w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5">
            <div className="flex gap-5 ">
              <div className="w-36">
                <img src="../src/assets/images/Goup2-IMG.png" alt="" />
              </div>
              <div className="w-full">
                <h1 className="font-semibold text-lg w-[256px]">
                  Senior Java and zOS SW Engineers
                </h1>
                <button className="mt-3 w-[63px] h-[26px] bg-[#FEF3F2] text-[#B42318] rounded-2xl font-medium">
                  Senior
                </button>
              </div>
            </div>
            <div className="flex gap-5 pt-4">
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/money.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] whitespace-nowrap">Thỏa thuận</p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/US.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Mỹ
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/briefcase.png"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Toàn thời gian
                </p>
              </div>
            </div>
            <div className="pt-4 flex justify-between">
              <span className=" text-[#848484] font-normal text-sm whitespace-nowrap">
                Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
              </span>
              <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                <img
                  src="../src/assets/images/heart.svg"
                  alt=""
                  className="w-[16px] h-[16px]"
                />
              </button>
            </div>
          </div>
          <div className="mt-[24px] w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5">
            <div className="flex gap-5 ">
              <div className="w-36">
                <img src="../src/assets/images/Group3-IMG.png" alt="" />
              </div>
              <div className="w-full">
                <h1 className="font-semibold text-lg w-[256px]">
                  Business Analyst (Global Market)
                </h1>
                <div className="flex gap-3 w-[256px]">
                  <button className="w-[70px] h-[26px]  bg-[#ECFDF3] text-[#027A48] rounded-2xl mt-3 font-medium">
                    Fresher
                  </button>
                  <button className="w-[62px] bg-[#EEF4FF] h-[26px] text-[#6941C6] rounded-2xl mt-3 font-medium">
                    Junior
                  </button>
                  <button className="w-[66px] bg-[#FFF6ED] h-[26px] text-[#C4320A] rounded-2xl mt-3 font-medium">
                    Middle
                  </button>
                  <button className="w-[27px] bg-[#DDDDDD] h-[26px] text-[#676767] rounded-full mt-3 font-medium">
                    +1
                  </button>
                </div>
              </div>
            </div>
            <div className="flex gap-5 pt-4">
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/money.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] whitespace-nowrap">35 triệu</p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/VN.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Hà Nội
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/briefcase.png"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Toàn thời gian
                </p>
              </div>
            </div>
            <div className="pt-4 flex justify-between">
              <span className=" text-[#848484] font-normal text-sm whitespace-nowrap">
                Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
              </span>
              <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                <img
                  src="../src/assets/images/heart.svg"
                  alt=""
                  className="w-[16px] h-[16px]"
                />
              </button>
            </div>
          </div>
          <div className="mt-[24px] w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5">
            <div className="flex gap-5 ">
              <div className="w-36">
                <img src="../src/assets/images/Group1-IMG.jpg" alt="" />
              </div>
              <div className="w-full">
                <h1 className="font-semibold text-lg w-[256px]">
                  Senior .NET (Rikkei Huế)
                </h1>
                <button className="w-[62px] bg-[#EEF4FF] h-[26px] text-[#6941C6] rounded-2xl mt-3 font-medium">
                  Junior
                </button>
              </div>
            </div>
            <div className="flex gap-5 pt-4">
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/money.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] whitespace-nowrap">Thỏa thuận</p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/VN.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Huế
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/briefcase.png"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Toàn thời gian
                </p>
              </div>
            </div>
            <div className="pt-4 flex justify-between">
              <span className=" text-[#848484] font-normal text-sm whitespace-nowrap">
                Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
              </span>
              <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                <img
                  src="../src/assets/images/heart.svg"
                  alt=""
                  className="w-[16px] h-[16px]"
                />
              </button>
            </div>
          </div>
        </div>
        <div className="flex w-full gap-[24px]">
          <div className="mt-[24px] w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5">
            <div className="flex gap-5 ">
              <div className="w-36">
                <img src="../src/assets/images/Group3-IMG.png" alt="" />
              </div>
              <div className="w-full">
                <h1 className="font-semibold text-lg w-[256px]">
                  Tuyển dụng kỹ sư CAD làm việc tại Tokyo
                </h1>
                <button className="w-[70px] h-[26px]  bg-[#ECFDF3] text-[#027A48] rounded-2xl mt-3 font-medium">
                  Fresher
                </button>
              </div>
            </div>
            <div className="flex gap-5 pt-4">
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/money.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] whitespace-nowrap">
                  400 - 600 man
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/JP.jpg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Nhật Bản
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/briefcase.png"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Toàn thời gian
                </p>
              </div>
            </div>
            <div className="pt-4 flex justify-between">
              <span className=" text-[#848484] font-normal text-sm whitespace-nowrap">
                Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
              </span>
              <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                <img
                  src="../src/assets/images/heart.svg"
                  alt=""
                  className="w-[16px] h-[16px]"
                />
              </button>
            </div>
          </div>
          <div className="mt-[24px] w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5">
            <div className="flex gap-5 ">
              <div className="w-36">
                <img src="../src/assets/images/Goup2-IMG.png" alt="" />
              </div>
              <div className="w-full">
                <h1 className="font-semibold text-lg w-[256px]">
                  Junior/Middle VueJS
                </h1>
                <div className="flex gap-3 w-[256px]">
                  <button className="w-[62px] bg-[#EEF4FF] h-[26px] text-[#6941C6] rounded-2xl mt-3 font-medium">
                    Junior
                  </button>
                  <button className="w-[66px] bg-[#FFF6ED] h-[26px] text-[#C4320A] rounded-2xl mt-3 font-medium">
                    Middle
                  </button>
                </div>
              </div>
            </div>
            <div className="flex gap-5 pt-4">
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/money.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] whitespace-nowrap">30 triệu</p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/VN.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Hà Nội
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/briefcase.png"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Toàn thời gian
                </p>
              </div>
            </div>
            <div className="pt-4 flex justify-between">
              <span className=" text-[#848484] font-normal text-sm whitespace-nowrap">
                Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
              </span>
              <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                <img
                  src="../src/assets/images/heart.svg"
                  alt=""
                  className="w-[16px] h-[16px]"
                />
              </button>
            </div>
          </div>
          <div className="mt-[24px] w-[407px] h-[230px] bg-[#ffffff] rounded-md border p-5">
            <div className="flex gap-5 ">
              <div className="w-36">
                <img src="../src/assets/images/Group1-IMG.jpg" alt="" />
              </div>
              <div className="w-full">
                <h1 className="font-semibold text-lg w-[256px]">
                  Senior .NET Developer (Rikkei Huế)
                </h1>
                <button className="mt-3 w-[63px] h-[26px] bg-[#FEF3F2] text-[#B42318] rounded-2xl font-medium">
                  Senior
                </button>
              </div>
            </div>
            <div className="flex gap-5 pt-4">
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/money.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] whitespace-nowrap">Thỏa thuận</p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/VN.svg"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Huế
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <img
                  src="../src/assets/images/briefcase.png"
                  alt=""
                  className="w-6 h-6"
                />
                <p className="text-[#3D3D3D] font-normal whitespace-nowrap">
                  Toàn thời gian
                </p>
              </div>
            </div>
            <div className="pt-4 flex justify-between">
              <span className=" text-[#848484] font-normal text-sm whitespace-nowrap">
                Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
              </span>
              <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
                <img
                  src="../src/assets/images/heart.svg"
                  alt=""
                  className="w-[16px] h-[16px]"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
