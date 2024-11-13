import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";
import { storage } from "../../config/firebase";

export default function ManageCV() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState<number>(0);
  const [cvList, setCvList] = useState<
    { title: string; imgCV: string; updateDate: string }[]
  >([]);
  const [user, setUser] = useState<{ userName: string; email: string } | null>(
    null
  );

  // Lưu danh sách CV vào localStorage
  const saveCvListToLocalStorage = (cvList: any) => {
    localStorage.setItem("cvList", JSON.stringify(cvList));
  };

  const handleUpload = async (file: File) => {
    if (!file) {
      alert("Please choose a file first!");
      return;
    }

    const storageRef = ref(storage, `images/${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(progress);
      },
      (error) => {
        console.error("Upload error:", error);
      },
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          const newCv = {
            title: `[CV] ${file.name}`,
            imgCV: downloadURL,
            updateDate: new Date().toLocaleString("vi-VN"),
            confirmAd: false,
          };

          // Update local CV list
          setCvList((prev) => {
            const updatedCvList = [...prev, newCv];
            saveCvListToLocalStorage(updatedCvList);
            return updatedCvList;
          });

          // Send the new CV data to the backend
          await fetch("http://localhost:8080/profile-cv", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ cv: newCv, userId: user?.id }), // Send user ID if needed
          });
        } catch (err) {
          console.error("Error updating profile with CV:", err);
        }
      }
    );
  };

  const fetchDataUser = async () => {
    try {
      const response = await fetch("http://localhost:8080/users");
      const data = await response.json();
      setUser(data[0]);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDataUser();

    // Lấy danh sách CV từ localStorage
    const storedCvList = localStorage.getItem("cvList");
    if (storedCvList) {
      setCvList(JSON.parse(storedCvList));
    }
  }, []);

  const handleManageCVClick = () => {
    navigate("/manage-cv");
  };

  const handlePersonalInfoClick = () => {
    navigate("/changeinfo");
  };

  return (
    <>
      <Header />
      <div className="flex gap-[24px]">
        <div className="w-full lg:w-[320px] h-full border-b lg:border-r border-gray-200 p-4 lg:p-8">
          <div className="flex items-center gap-4 mb-8">
            <img src="../src/assets/images/Dropdown.png" alt="Profile" />
            <div>
              <h1 className="font-bold text-lg">{user?.userName}</h1>
              <p className="text-gray-500">{user?.email}</p>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <img src="../src/assets/icons/icon1.png" alt="Info" />
              <h1
                className="text-gray-900 font-semibold cursor-pointer"
                onClick={handlePersonalInfoClick}
              >
                Thông tin cá nhân
              </h1>
            </div>
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={handleManageCVClick}
            >
              <img src="../src/assets/icons/note-2.png" alt="CV" />
              <h1 className="text-gray-900 font-semibold">Quản lý CV</h1>
            </div>
            <div className="flex items-center gap-3">
              <img src="../src/assets/icons/award.png" alt="Schedule" />
              <h1 className="text-gray-900 font-semibold">Quản lý chứng chỉ</h1>
            </div>
            <div className="flex items-center gap-3">
              <img src="../src/assets/icons/icon3.png" alt="Schedule" />
              <h1 className="text-gray-900 font-semibold">Lịch phỏng vấn</h1>
            </div>
            <div className="flex items-center gap-3">
              <img src="../src/assets/icons/icon4.png" alt="Password" />
              <h1 className="text-gray-900 font-semibold">Đổi mật khẩu</h1>
            </div>
          </div>
        </div>

        {/* Div hiển thị CVs */}
        <div className="bg-gray-100 flex flex-col w-full">
          <div className="flex pt-[32px] px-[24px]">
            <div>
              <h1 className="font-bold">CV đã tải lên</h1>
              <p className="text-gray-500 pt-2">
                Hãy xem và cập nhật CV mới nhất của bạn.
              </p>
            </div>
            <label className="ml-auto flex items-center gap-2 bg-red-100 w-[149px] h-12 px-4 rounded-lg cursor-pointer">
              <input
                type="file"
                onChange={(e) =>
                  e.target.files && handleUpload(e.target.files[0])
                }
                className="hidden"
              />
              <img src="../src/assets/icons/export.png" alt="" />
              <p className="text-red-700">Tải CV lên</p>
            </label>
          </div>

          {/* Nội dung CV */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[26px] px-[24px] mt-[24px] pt-[20px]">
            {cvList.map((cv, index) => (
              <CVCard
                key={index}
                title={cv.title}
                updateDate={cv.updateDate}
                imgCV={cv.imgCV}
              />
            ))}
          </div>
        </div>
      </div>{" "}
      <br />
      <br />
      <br />
      <br />
      <Footer />
    </>
  );
}

function CVCard({
  title,
  updateDate,
  imgCV,
}: {
  title: string;
  updateDate: string;
  imgCV: string;
}) {
  return (
    <div className="relative w-[270px] h-[210px]">
      <img src={imgCV} alt="CV Image" className="w-full rounded-md" />
      <img
        src="../src/assets/images/Rectangle 139.png"
        alt="Overlay"
        className="absolute top-0 left-0 w-full rounded-md"
      />
      <div className="absolute inset-0 flex flex-col justify-end bg-black bg-opacity-40 text-white p-4">
        <h2 className="text-base font-semibold w-[227px]">{title}</h2>
        <p className="text-xs font-normal">Cập nhật lần cuối {updateDate}</p>
        <div className="flex justify-between items-center mt-4">
          <div className="flex gap-4">
            <button className="w-[75px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
              <span className="text-xs">Xem CV</span>
            </button>
            <button className="w-[85px] h-[24px] flex items-center justify-center bg-[#abaaaa] rounded-xl gap-2">
              <span className="text-xs">Tải xuống</span>
            </button>
          </div>
          <button className="h-[24px] w-[24px] rounded-full bg-[#abaaaa] flex justify-center items-center">
            <img
              src="../src/assets/images/trash.svg"
              alt="Trash Icon"
              className="w-[12px] h-[12px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
