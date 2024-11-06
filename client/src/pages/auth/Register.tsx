import React, { useState } from "react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Reset lại lỗi
    setError("");

    // Kiểm tra các trường hợp lỗi
    if (!email) {
      setError("Vui lòng nhập email.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Mật khẩu và xác nhận mật khẩu không khớp.");
      return;
    }
    if (password.length < 12) {
      setError("Mật khẩu phải dài ít nhất 12 ký tự.");
      return;
    }

    // Gửi dữ liệu đăng ký (tại đây bạn có thể thêm logic gọi API đăng ký)
    console.log("Đăng ký thành công với email:", email);
  };

  return (
    <div className="flex gap-[135px] w-[1408px]">
      <div>
        <img src="../src/assets/images/Decor.png" alt="" />

        <form
          onSubmit={handleSubmit}
          className="border-none w-[481px] h-[468px] flex-col flex gap-6 ml-[120px]"
        >
          <div>
            <img
              className="relative absolute bottom-24 w-[138px] h-[32px]"
              src="../src/assets/images/Logo.png"
              alt="Logo"
            />
            <h1 className="font-bold text-[32px]">Đăng ký</h1>
            <p>Cùng phát triển con đường sự nghiệp với Rikkei Jobs</p>
          </div>

          <div className="flex flex-col">
            <p>Email</p>
            <input
              className="border border-gray-400 rounded-[8px] h-[35px]"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex flex-col">
            <p>Mật khẩu</p>
            <input
              className="border border-gray-400 rounded-[8px] h-[35px] p-2"
              type="password"
              placeholder="***********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex flex-col">
            <p>Xác nhận mật khẩu</p>
            <input
              className="border border-gray-400 rounded-[8px] h-[35px] p-2"
              type="password"
              placeholder="***********"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          {error && <p className="text-red-500">{error}</p>}

          <button
            type="submit"
            className="text-white bg-red-500 w-[481px] h-[35px] rounded-[8px]"
          >
            Đăng ký
          </button>
        </form>
      </div>

      <div>
        <img
          className="w-[704px] h-[960px]"
          src="../src/assets/images/IMG.png"
          alt="Decorative"
        />
      </div>
    </div>
  );
}
