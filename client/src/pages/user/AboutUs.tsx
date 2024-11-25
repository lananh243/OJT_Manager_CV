import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function AboutUs() {
  const milestones = [
    {
      year: "2012",
      image: "../src/assets/images/image 40.png",
      description: "Rikkeisoft được thành lập bởi 6 kỹ sư CNTT",
    },
    {
      year: "2013",
      image: "../src/assets/images/image 41.png",
      description: "Đạt doanh thu 1 triệu USD",
    },
    {
      year: "2014",
      image: "../src/assets/images/image 39.png",
      description: "Top 30 doanh nghiệp ICT Việt Nam",
    },
    {
      year: "2016",
      image: "../src/assets/images/image 32.png",
      description: "Thành lập Rikkei Japan và chi nhánh Đà Nẵng",
    },
    {
      year: "2019",
      image: "../src/assets/images/image 42.png",
      description:
        "Quy mô 1.000 nhân sự - Thành lập Rikkei AI, Rikkei Academy và chi nhánh tại TP.HCM",
    },
    {
      year: "2020",
      image: "../src/assets/images/image 43.png",
      description:
        "Giải Best Venture 100 Japan Top 10 doanh nghiệp ICT Việt Nam đối với Japan Digital Trade Show Chuỗi nhà máy Rikkei",
    },
    {
      year: "2021",
      image: "../src/assets/images/image 44.png",
      description: "Thành lập Quỹ Rikkei Capital",
    },
    {
      year: "2022",
      image: "../src/assets/images/image 45.png",
      description:
        "Hơn 10 năm thành lập\nĐạt giải Bạc tại giải thưởng IT World\nThành lập Rikkei Uni Hub\nThành lập Rikkei Education",
    },
    {
      year: "2023",
      image: "../src/assets/images/image 46.png",
      description:
        "Tháng 7/2023: thành lập ReTech và Trans M\nTháng 5/2023 thành lập Rikkei Thailand",
    },
  ];

  return (
    <div>
      <Header></Header>
      <div className="flex w-full flex-col items-center ">
        {/* Banner Section */}
        <div className="w-full h-[320px]">
          <img
            src="../src/assets/images/1 - Banner.png"
            alt="Banner"
            className="w-full h-full object-cover "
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
              thành viên. Bằng việc cung cấp các giải pháp công nghệ toàn diện
              như AI, Robotics, Blockchain và chuyển đổi số, Rikkeisoft đang góp
              phần nâng cao năng lực cạnh tranh của doanh nghiệp Việt trên thị
              trường quốc tế. Hiện tại, Rikkeisoft đã hiện diện tại nhiều quốc
              gia trên thế giới như Mỹ, Nhật Bản, Singapore, Hàn Quốc và Thái
              Lan, góp phần đưa công nghệ Việt Nam vươn tầm quốc tế.
            </p>
          </div>

          {/* Decor Image Positioned */}
          <img
            src="../src/assets/images/Decor.png"
            alt=""
            className="absolute w-[492px] h-[356px] left-[2px] mt-[90px]"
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
        <div className="relative w-full h-[480px] py-[10px]">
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
          <br />
          <br />
          <br />
          <br />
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
              <h2 className="font-bold uppercase text-[32px] py-[68px]">
                hệ sinh thái rikkeisoft
              </h2>
            </div>
            <img
              src="../src/assets/images/Decor2.png"
              className="absolute top-0 right-0  mb-[200px] w-[750px] "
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
          <div
            className="w-full py-12 px-4 text-white bg-cover bg-center"
            style={{ backgroundImage: "url('../src/assets/images/Img 1.png')" }}
          >
            <h1 className="text-center text-3xl font-bold mb-12">
              HÀNH TRÌNH 12 NĂM PHÁT TRIỂN
            </h1>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute h-1 bg-white/20 top-32 left-0 right-0" />

              {/* Timeline items */}
              <div className="flex gap-6 overflow-x-auto pb-8 relative">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className="flex flex-col items-center flex-shrink-0 w-64"
                  >
                    <div className="relative mb-4">
                      <img
                        src={milestone.image}
                        alt={`Milestone ${milestone.year}`}
                        className="w-[390px] h-[300px] object-cover rounded"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                        <span className="text-2xl font-bold">
                          {milestone.year}
                        </span>
                      </div>
                    </div>

                    <div className="h-8 w-1 bg-white relative">
                      <div className="absolute -top-1 -left-1.5 w-4 h-4 bg-white rounded-full" />
                    </div>

                    <p className="text-sm text-center mt-4 whitespace-pre-line">
                      {milestone.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <img
              src="../src/assets/images/giatricotloi.png"
              className="w-full"
              alt=""
            />
          </div>
          <div className="bg-white">
            <img
              src="../src/assets/images/giaithuong.png"
              className="w-full"
              alt=""
            />
          </div>
          <div className="bg-white">
            <img
              src="../src/assets/images/chungchi.png"
              className="w-full"
              alt=""
            />
          </div>
          <div className="bg-white">
            <img
              src="../src/assets/images/doitac.png"
              className="w-full"
              alt=""
            />
          </div>
          <div className="bg-white">
            <img
              src="../src/assets/images/khachhang.png"
              className="w-full"
              alt=""
            />
          </div>
          <Footer></Footer>
        </div>
      </div>
    </div>
  );
}
