import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
// import Decor01 from "../../assets/images/Decor.png"
import Decor02 from "../../assets/images/Banner_IMG.png"


export default function Home() {
  return <div className="flex flex-col">
    {/* <div>Home</div> */}
    <Header />
    {/* banner */}
    <div className=" w-full max-h-[435px] bg-no-repeat bg-contain" style={{ backgroundImage: `url(${Decor02})`, width: 'full' }}>
      {/* <img src={Decor01} /> */}
      <img className="relative " src="../src/assets/images/Cover.png" alt="" />
      <img className="relative bottom-[379px]" src="../src/assets/images/Decor-banner.png" alt="" />
      <img className="relative bottom-[616px] ml-[430px]" src="../src/assets/images/Decor-banner2.png" alt="" />
      <img className="relative bottom-[872px] ml-[786px]" src="../src/assets/images/Decor 1111.png" alt="" />
      <div className="absolute bottom-[250px] ml-[240px]  ">
        <h1 className="font-bold text-[48px] text-white">Tìm kiếm việc làm cùng Rikkei Jobs!</h1>
        <div className="flex justify-between">
          <div className=" flex gap-[12px] ">
            <div className="relative">
              <input
                type="text"
                className="w-[418px] h-[48px] pl-10 pr-20 border rounded-md"
                placeholder="Vị trí ứng tuyển"
              />
              <img
                src="../src/assets/images/search-normal.png"
                alt="icon"
                className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
              />
              {/* 
        <img
          src="../src/assets/images/straightLine.png"
          alt=""
          className="pl-7 absolute top-[30px]"
        /> */}
            </div>

            <div className="flex gap-[24px]">
              <div className="relative ">
                <input
                  type="text"
                  className="w-[204px] h-[48px] pl-10 pr-10 border rounded"
                  placeholder="Tất cả địa điểm"
                />

                <img
                  src="../src/assets/images/location.png"
                  alt="icon"
                  className="absolute top-1/2 left-3 transform -translate-y-1/2 w-[20px] h-[20px]"
                />

                <img
                  src="../src/assets/images/arrow-down.png"
                  alt="arrow"
                  className="absolute top-1/2 right-3 transform -translate-y-1/2 pointer-events-none w-[20px] h-[20px]"
                />
              </div>
            </div>

            <button
              className="w-[140px] h-[48px] bg-[#AB1F24] text-lg rounded-md font-semibold text-white
"
            >
              Tìm kiếm
            </button>
          </div>
        </div>
      </div>
    </div>
    {/* home */}
    <div className="w-[full] pl-[120px] pr-[120px] pb-[136px]">
      <div className="w-full h-auto flex justify-between items-center mb-4">
        <h1 className="text-2xl sm:text-3xl font-bold">Việc nổi bật</h1>
        <p className="flex items-center text-blue-600 cursor-pointer">
          Xem tất cả
          <img className="w-5 h-5 ml-2" src="../src/assets/images/arrow-up-right.png" alt="" />
        </p>
      </div>

      <div className="w-full h-auto flex justify-between items-center flex-wrap gap-4">
        <div className="flex flex-wrap gap-4">
          <button className="bg-red-500 text-white rounded px-4 py-2">Ngẫu nhiên</button>
          <button className="bg-gray-100 rounded px-4 py-2">Hà Nội</button>
          <button className="bg-gray-100 rounded px-4 py-2">TP Hồ Chí Minh</button>
          <button className="bg-gray-100 rounded px-4 py-2">Miền Bắc</button>
          <button className="bg-gray-100 rounded px-4 py-2">Miền Nam</button>
        </div>

        <div>
          <select className="bg-gray-100 rounded px-4 py-2" name="lọc theo" id="">
            <option value="">Lọc theo: <span className="font-semibold"> Địa điểm</span></option>
            <option value="hanoi">Hà Nội</option>
            <option value="hochiminh">Hồ Chí Minh</option>
            <option value="mienbac">Miền Bắc</option>
            <option value="miennam">Miền Nam</option>
          </select>
        </div>
      </div>

      {/*  */}



      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
        {/* Job Card 1 */}
        <div className="mt-6 h-auto bg-white rounded-md border p-4 shadow-sm">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-24">
              <img src="../src/assets/images/Group1-IMG.jpg" alt="" className="w-full h-auto rounded-md" />
            </div>
            <div className="flex-1">
              <h1 className="font-semibold text-base lg:text-lg text-red-600">
                Sales IT làm việc tại Tokyo - Nagoya - Osaka
              </h1>
              <button className="px-3 py-1 bg-[#ECFDF3] text-[#027A48] rounded-2xl mt-2 font-medium text-sm">
                Fresher
              </button>
            </div>
          </div>
          <div className="flex gap-4 pt-4 text-sm flex-wrap">
            <div className="flex gap-1 items-center">
              <img src="../src/assets/images/money.svg" alt="" className="w-5 h-5" />
              <p className="text-[#3D3D3D]">400 - 600 man</p>
            </div>
            <div className="flex gap-1 items-center">
              <img src="../src/assets/images/JP.jpg" alt="" className="w-5 h-5" />
              <p className="text-[#3D3D3D]">Nhật Bản</p>
            </div>
            <div className="flex gap-1 items-center">
              <img src="../src/assets/images/briefcase.png" alt="" className="w-5 h-5" />
              <p className="text-[#3D3D3D]">Toàn thời gian</p>
            </div>
          </div>
          <div className="pt-4 flex justify-between items-center">
            <span className="text-[#848484] text-xs">
              Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
            </span>
            <button className="w-8 h-8 bg-white flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
              <img src="../src/assets/images/heart.svg" alt="" className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Job Card 2 */}
        <div className="mt-6 h-auto bg-white rounded-md border p-4 shadow-sm">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-24">
              <img src="../src/assets/images/Goup2-IMG.png" alt="" className="w-full h-auto rounded-md" />
            </div>
            <div className="flex-1">
              <h1 className="font-semibold text-base lg:text-lg">
                SE/BrSE (Outsystem) làm việc tại Tokyo/Nagoya
              </h1>
              <button className="px-3 py-1 bg-[#EEF4FF] text-[#6941C6] rounded-2xl mt-2 font-medium text-sm">
                Junior
              </button>
            </div>
          </div>
          <div className="flex gap-4 pt-4 text-sm flex-wrap">
            <div className="flex gap-1 items-center">
              <img src="../src/assets/images/money.svg" alt="" className="w-5 h-5" />
              <p className="text-[#3D3D3D]">500 - 700 man</p>
            </div>
            <div className="flex gap-1 items-center">
              <img src="../src/assets/images/JP.jpg" alt="" className="w-5 h-5" />
              <p className="text-[#3D3D3D]">Nhật Bản</p>
            </div>
            <div className="flex gap-1 items-center">
              <img src="../src/assets/images/briefcase.png" alt="" className="w-5 h-5" />
              <p className="text-[#3D3D3D]">Toàn thời gian</p>
            </div>
          </div>
          <div className="pt-4 flex justify-between items-center">
            <span className="text-[#848484] text-xs">
              Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
            </span>
            <button className="w-8 h-8 bg-white flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
              <img src="../src/assets/images/heart.svg" alt="" className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Job Card 3 */}
        <div className="mt-6 h-auto bg-white rounded-md border p-4 shadow-sm">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-24">
              <img src="../src/assets/images/Group3-IMG.png" alt="" className="w-full h-auto rounded-md" />
            </div>
            <div className="flex-1">
              <h1 className="font-semibold text-base lg:text-lg">
                Marketing Executive (Korea)
              </h1>
              <button className="px-3 py-1 bg-[#FEF3F2] text-[#B42318] rounded-2xl mt-2 font-medium text-sm">
                Senior
              </button>
            </div>
          </div>
          <div className="flex gap-4 pt-4 text-sm flex-wrap">
            <div className="flex gap-1 items-center">
              <img src="../src/assets/images/money.svg" alt="" className="w-5 h-5" />
              <p className="text-[#3D3D3D]">$1000</p>
            </div>
            <div className="flex gap-1 items-center">
              <img src="../src/assets/images/JP.jpg" alt="" className="w-5 h-5" />
              <p className="text-[#3D3D3D]">Nhật Bản</p>
            </div>
            <div className="flex gap-1 items-center">
              <img src="../src/assets/images/briefcase.png" alt="" className="w-5 h-5" />
              <p className="text-[#3D3D3D]">Toàn thời gian</p>
            </div>
          </div>
          <div className="pt-4 flex justify-between items-center">
            <span className="text-[#848484] text-xs">
              Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
            </span>
            <button className="w-8 h-8 bg-white flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
              <img src="../src/assets/images/heart.svg" alt="" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/*  */}

      <div className="flex w-full gap-6 flex-wrap">
        <div className="mt-6 w-full sm:w-[407px] lg:w-[407px] h-auto bg-white rounded-md border p-5">
          <div className="flex gap-5">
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
              <img src="../src/assets/images/money.svg" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] whitespace-nowrap">Thỏa thuận</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/US.svg" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] font-normal whitespace-nowrap">Mỹ</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/briefcase.png" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] font-normal whitespace-nowrap">Toàn thời gian</p>
            </div>
          </div>
          <div className="pt-4 flex justify-between">
            <span className="text-[#848484] font-normal text-sm whitespace-nowrap">
              Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
            </span>
            <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
              <img src="../src/assets/images/heart.svg" alt="" className="w-[16px] h-[16px]" />
            </button>
          </div>
        </div>

        <div className="mt-6 w-full sm:w-[407px] lg:w-[407px] h-auto bg-white rounded-md border p-5">
          <div className="flex gap-5">
            <div className="w-36">
              <img src="../src/assets/images/Group3-IMG.png" alt="" />
            </div>
            <div className="w-full">
              <h1 className="font-semibold text-lg w-[256px]">
                Business Analyst (Global Market)
              </h1>
              <div className="flex gap-3 w-[256px]">
                <button className="w-[70px] h-[26px] bg-[#ECFDF3] text-[#027A48] rounded-2xl mt-3 font-medium">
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
              <img src="../src/assets/images/money.svg" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] whitespace-nowrap">35 triệu</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/VN.svg" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] font-normal whitespace-nowrap">Hà Nội</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/briefcase.png" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] font-normal whitespace-nowrap">Toàn thời gian</p>
            </div>
          </div>
          <div className="pt-4 flex justify-between">
            <span className="text-[#848484] font-normal text-sm whitespace-nowrap">
              Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
            </span>
            <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
              <img src="../src/assets/images/heart.svg" alt="" className="w-[16px] h-[16px]" />
            </button>
          </div>
        </div>

        <div className="mt-6 w-full sm:w-[407px] lg:w-[407px] h-auto bg-white rounded-md border p-5">
          <div className="flex gap-5">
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
              <img src="../src/assets/images/money.svg" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] whitespace-nowrap">Thỏa thuận</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/VN.svg" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] font-normal whitespace-nowrap">Huế</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/briefcase.png" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] font-normal whitespace-nowrap">Toàn thời gian</p>
            </div>
          </div>
          <div className="pt-4 flex justify-between">
            <span className="text-[#848484] font-normal text-sm whitespace-nowrap">
              Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
            </span>
            <button className="w-[32px] h-[32px] bg-[#ffffff] flex justify-center items-center rounded-md border-[#DDDDDD] border shadow-sm">
              <img src="../src/assets/images/heart.svg" alt="" className="w-[16px] h-[16px]" />
            </button>
          </div>
        </div>
      </div>


      <div className="flex w-full gap-6 flex-wrap">
        {/* Card 1 */}
        <div className="mt-6 w-full sm:w-[calc(33.33%-16px)] bg-white rounded-md border p-5 h-auto">
          <div className="flex gap-5">
            <div className="w-24 sm:w-36">
              <img src="../src/assets/images/Group3-IMG.png" alt="" className="w-full h-auto" />
            </div>
            <div className="flex-1">
              <h1 className="font-semibold text-lg max-w-full">
                Tuyển dụng kỹ sư CAD làm việc tại Tokyo
              </h1>
              <button className="px-3 h-[26px] bg-[#ECFDF3] text-[#027A48] rounded-2xl mt-3 font-medium">
                Fresher
              </button>
            </div>
          </div>
          <div className="flex gap-5 pt-4 flex-wrap">
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/money.svg" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D]">400 - 600 man</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/JP.jpg" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] font-normal">Nhật Bản</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/briefcase.png" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] font-normal">Toàn thời gian</p>
            </div>
          </div>
          <div className="pt-4 flex justify-between">
            <span className="text-[#848484] font-normal text-sm">
              Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
            </span>
            <button className="w-8 h-8 bg-white flex justify-center items-center rounded-md border border-[#DDDDDD] shadow-sm">
              <img src="../src/assets/images/heart.svg" alt="" className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="mt-6 w-full sm:w-[calc(33.33%-16px)] bg-white rounded-md border p-5 h-auto">
          <div className="flex gap-5">
            <div className="w-24 sm:w-36">
              <img src="../src/assets/images/Goup2-IMG.png" alt="" className="w-full h-auto" />
            </div>
            <div className="flex-1">
              <h1 className="font-semibold text-lg max-w-full">
                Junior/Middle VueJS
              </h1>
              <div className="flex gap-3 flex-wrap">
                <button className="px-3 h-[26px] bg-[#EEF4FF] text-[#6941C6] rounded-2xl mt-3 font-medium">
                  Junior
                </button>
                <button className="px-3 h-[26px] bg-[#FFF6ED] text-[#C4320A] rounded-2xl mt-3 font-medium">
                  Middle
                </button>
              </div>
            </div>
          </div>
          <div className="flex gap-5 pt-4 flex-wrap">
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/money.svg" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D]">30 triệu</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/VN.svg" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] font-normal">Hà Nội</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/briefcase.png" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] font-normal">Toàn thời gian</p>
            </div>
          </div>
          <div className="pt-4 flex justify-between">
            <span className="text-[#848484] font-normal text-sm">
              Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
            </span>
            <button className="w-8 h-8 bg-white flex justify-center items-center rounded-md border border-[#DDDDDD] shadow-sm">
              <img src="../src/assets/images/heart.svg" alt="" className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Card 3 */}
        <div className="mt-6 w-full sm:w-[calc(33.33%-16px)] bg-white rounded-md border p-5 h-auto">
          <div className="flex gap-5">
            <div className="w-24 sm:w-36">
              <img src="../src/assets/images/Group1-IMG.jpg" alt="" className="w-full h-auto" />
            </div>
            <div className="flex-1">
              <h1 className="font-semibold text-lg max-w-full">
                Senior .NET Developer (Rikkei Huế)
              </h1>
              <button className="px-3 h-[26px] bg-[#FEF3F2] text-[#B42318] rounded-2xl mt-3 font-medium">
                Senior
              </button>
            </div>
          </div>
          <div className="flex gap-5 pt-4 flex-wrap">
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/money.svg" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D]">Thỏa thuận</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/VN.svg" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] font-normal">Huế</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src="../src/assets/images/briefcase.png" alt="" className="w-6 h-6" />
              <p className="text-[#3D3D3D] font-normal">Toàn thời gian</p>
            </div>
          </div>
          <div className="pt-4 flex justify-between">
            <span className="text-[#848484] font-normal text-sm">
              Cập nhật 3 giờ trước - Còn <b>10</b> ngày để ứng tuyển
            </span>
            <button className="w-8 h-8 bg-white flex justify-center items-center rounded-md border border-[#DDDDDD] shadow-sm">
              <img src="../src/assets/images/heart.svg" alt="" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

    </div>


    {/*  */}

    {/* <img className="w-[full]" src="../src/assets/images/4 - con số nổi bật.png" alt="" /> */}



    <div className="relative w-full h-[480px] py-[10px]">
      {/* Background Image */}
      <img
        src="../src/assets/images/Img 1.png"
        alt=""
        className="w-full h-full object-cover"
      />

      {/* Statistics Cards */}
      <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Single Statistic Card */}
          <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-full sm:w-[400px] h-[120px] flex flex-col justify-start">
            <p className="text-lg text-[#505050] font-bold mb-0.5">Số năm kinh nghiệm</p>
            <p className="text-[48px] text-[#BC2228] font-bold leading-tight">10+</p>
          </div>

          <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-full sm:w-[400px] h-[120px] flex flex-col justify-start">
            <p className="text-lg text-[#505050] font-bold mb-0.5">Khách hàng quốc tế</p>
            <p className="text-[48px] text-[#BC2228] font-bold leading-tight">500+</p>
          </div>

          <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-full sm:w-[400px] h-[120px] flex flex-col justify-start">
            <p className="text-lg text-[#505050] font-bold mb-0.5">Dự án thành công</p>
            <p className="text-[48px] text-[#BC2228] font-bold leading-tight">1000+</p>
          </div>

          <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-full sm:w-[400px] h-[120px] flex flex-col justify-start">
            <p className="text-lg text-[#505050] font-bold mb-0.5">Văn phòng và chi nhánh</p>
            <p className="text-[48px] text-[#BC2228] font-bold leading-tight">10</p>
          </div>

          <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-full sm:w-[400px] h-[120px] flex flex-col justify-start">
            <p className="text-lg text-[#505050] font-bold mb-0.5">Top công ty Công nghệ Việt Nam</p>
            <p className="text-[48px] text-[#BC2228] font-bold leading-tight">Top 3</p>
          </div>

          <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-full sm:w-[400px] h-[120px] flex flex-col justify-start">
            <p className="text-lg text-[#505050] font-bold mb-0.5">Tỷ lệ khách hàng hài lòng</p>
            <p className="text-[48px] text-[#BC2228] font-bold leading-tight">97%</p>
          </div>
        </div>
      </div>
    </div>

    <img className="w-[full]" src="../src/assets/images/5 - đối tác.png" alt="" />




    <Footer />
  </div>;
}
