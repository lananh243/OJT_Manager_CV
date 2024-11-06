import React from "react";

export default function AboutUs() {
  return (
    <div className="flex w-full flex-col items-center   ">
      {/* Banner Section */}
      <div className="w-full h-[320px]">
        <img
          src="../src/assets/images/1 - Banner.png"
          alt="Banner"
          className="w-full h-full object-cover"
        />
      </div>
      {/* Main Content Section */}
      <div className="grid grid-cols-2 w-full px-[100px] py-[50px] gap-[100px]">
        {/* Text Content Section */}
        <div className=" p-4">
          <h2 className="text-xl font-bold uppercase">
            Công Ty Cổ Phần Rikkeisoft
          </h2>
          <p className="text-base font-semibold">
            Top 3 Doanh nghiệp CNTT tại Việt Nam
          </p>
          <p className="mt-4 text-gray-700 text-lg leading-relaxed">
            Thành lập năm 2012, Rikkeisoft đã trở thành một trong những doanh
            nghiệp công nghệ hàng đầu tại Việt Nam và Nhật Bản với gần 2.000
            thành viên. Bằng việc cung cấp các giải pháp công nghệ toàn diện như
            AI, Robotics, Blockchain và chuyển đổi số, Rikkeisoft đang góp phần
            nâng cao năng lực cạnh tranh của doanh nghiệp Việt trên thị trường
            quốc tế. Hiện tại, Rikkeisoft đã hiện diện tại nhiều quốc gia trên
            thế giới như Mỹ, Nhật Bản, Singapore, Hàn Quốc và Thái Lan, góp phần
            đưa công nghệ Việt Nam vươn tầm quốc tế.
          </p>
        </div>

        {/* Decor Image Positioned */}
        <img
          src="../src/assets/images/Decor.png"
          alt=""
          className="absolute w-[492px] h-[356px] "
        />

        {/* Image Section */}
        <div className="w-full h-[388px] rounded-lg overflow-hidden">
          <img
            src="../src/assets/images/IMAGES.png"
            alt="Presentation Image"
            className="object-contain w-full h-full"
          />
        </div>
      </div>
      <div className="relative w-full h-[480px]">
        {/* Background Image */}
        <img
          src="../src/assets/images/Img 1.png"
          alt=""
          className="w-full h-full object-cover"
        />

        {/* Statistics Cards */}

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-3 gap-[60px]">
            {/* Single Statistic Card */}
            <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-[400px] h-[120px] flex flex-col justify-start">
              <p className="text-lg text-[#505050] font-bold mb-0.5">
                Số lượng nhân viên
              </p>
              <p className="text-[48px] text-[#BC2228] font-bold leading-tight">
                2000
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-[400px] h-[120px] flex flex-col justify-start">
              <p className="text-lg text-[#505050] font-bold mb-0.5">
                Dự án thực hiện
              </p>
              <p className="text-[48px] text-[#BC2228] font-bold leading-tight">
                1000+
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-[400px] h-[120px] flex flex-col justify-start">
              <p className="text-lg text-[#505050] font-bold mb-0.5">
                Khách hàng
              </p>
              <p className="text-[48px] text-[#BC2228] font-bold leading-tight">
                500
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-[400px] h-[120px] flex flex-col justify-start">
              <p className="text-lg text-[#505050] font-bold mb-0.5">
                Số năm kinh nghiêm
              </p>
              <p className="text-[48px] text-[#BC2228] font-bold leading-tight">
                12
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-[400px] h-[120px] flex flex-col justify-start">
              <p className="text-lg text-[#505050] font-bold mb-0.5">
                Văn phòng đại diện tại các thành phố
              </p>
              <p className="text-[48px] text-[#BC2228] font-bold leading-tight">
                10
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md pt-4 px-6 pb-6 w-[400px] h-[120px] flex flex-col justify-start">
              <p className="text-lg text-[#505050] font-bold mb-0.5">
                Tỷ lệ giữ chân khách hàng
              </p>
              <p className="text-[48px] text-[#BC2228] font-bold leading-tight">
                97%
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center h-screen">
          {/* Tiêu đề */}
          <div className="text-center mb-4">
            <h2 className="font-bold uppercase text-[32px]">
              Văn phòng đại diện
            </h2>
          </div>

          {/* Hình ảnh bản đồ */}
          <img
            src="../src/assets/images/map.png"
            alt="Map"
            className="w-[1024px] h-[644px] object-cover"
          />
        </div>
        <div className="relative flex flex-col items-center">
          <div className="text-center mb-4 relative">
            <h2 className="font-bold uppercase text-[32px]">
              hệ sinh thái rikkeisoft
            </h2>
          </div>
          <img
            src="../src/assets/images/Decor2.png"
            className="absolute top-0 right-0  mb-[200px] w-[750px] h-[543px543px]"
            alt=""
          />
          <div className="flex justify-center py-[73px]">
            <img
              src="../src/assets/images/hesinhthai.png"
              className="w-[1200px] h-[649px] object-cover"
              alt=""
            />
          </div>
        </div>
      </div>

      {/* 
      <div className="container mx-auto py-10">
        <h1 className="text-center text-white text-3xl font-bold mb-8">
          HÀNH TRÌNH 12 NĂM PHÁT TRIỂN
        </h1>
        <div className="flex overflow-x-auto space-x-6">
          <div className="bg-white rounded-lg shadow-lg w-60 p-4">
            <img
              src="image1.jpg"
              alt="Image 1"
              className="rounded-md mb-4"
            ></img>
            <p className="text-red-600 font-bold">2012</p>
            <p>Thành lập công ty Cổ phần OHT</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg w-60 p-4">
            <img
              src="image2.jpg"
              alt="Image 2"
              className="rounded-md mb-4"
            ></img>
            <p className="text-red-600 font-bold">2013</p>
            <p>Đổi tên thành Rikkei Inc</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg w-60 p-4">
            <img
              src="image3.jpg"
              alt="Image 3"
              className="rounded-md mb-4"
            ></img>
            <p className="text-red-600 font-bold">2014</p>
            <p>Thành lập chi nhánh tại Việt Nam</p>
          </div>
        </div>
      </div> */}
    </div>
  );
}
