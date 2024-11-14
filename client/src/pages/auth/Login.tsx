import { Button, Checkbox, Form, Input, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { User } from "../../interface";

export default function LoginPage() {
  const navigate = useNavigate();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = async (values: { email: string; password: string }) => {
    const { email, password } = values;

    if (!validateEmail(email)) {
      message.error("Email không đúng định dạng");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/users");
      const data: User[] = await response.json();

      const user = data.find(
        (user: User) => user.email === email && user.password === password
      );

      if (user) {
        if (user.status !== "active") {
          message.error("Tài khoản của bạn không hoạt động");
          return;
        }

        localStorage.setItem("user", JSON.stringify(user));
        navigate("/");
      } else {
        message.error("Tài khoản không tồn tại");
      }
    } catch (error) {
      message.error("Có lỗi xảy ra, vui lòng thử lại sau");
    }
  };

  return (
    <div className="min-h-screen w-full relative flex flex-col justify-center lg:flex-row">
      {/* Left Side - Login Form */}
      <img
        className="absolute h-[400px] -top-[200px] left-0"
        src="../src/assets/images/Decor.png"
        alt=""
      />
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full relative max-w-md space-y-8">
          {/* Logo */}
          <Link to="/" className="flex justify-start">
            <img
              src="../src/assets/images/Logo.png"
              alt="Rikkei Jobs Logo"
              className="h-9"
            />
          </Link>

          {/* Login Form */}
          <div className="space-y-6">
            <div>
              <h2 className="text-[32px] font-bold text-gray-900">Đăng nhập</h2>
              <p className="mt-2 text-[16px] text-gray-600">
                Cùng phát triển con đường sự nghiệp với Rikkei Jobs
              </p>
            </div>

            <Form
              onFinish={handleLogin}
              layout="vertical"
              initialValues={{ remember: true }}
              className="space-y-6"
            >
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Email không được để trống" },
                  {
                    type: "email",
                    message: "Email không đúng định dạng",
                  },
                ]}
              >
                <Input
                  placeholder="you@company.com"
                  className="w-full h-12 border rounded-md"
                />
              </Form.Item>

              <Form.Item
                label="Mật khẩu"
                name="password"
                rules={[
                  { required: true, message: "Mật khẩu không được để trống" },
                ]}
              >
                <div className="relative">
                  <Input.Password
                    placeholder="••••••••"
                    className="w-full h-12 border rounded-md"
                  />
                </div>
              </Form.Item>

              <div className="flex items-center justify-between">
                <Form.Item name="remember" noStyle>
                  <Checkbox className="text-sm text-gray-600">
                    Ghi nhớ đăng nhập
                  </Checkbox>
                </Form.Item>
                <Link
                  to="#"
                  className="text-sm text-red-600 hover:text-red-500"
                >
                  Quên mật khẩu?
                </Link>
              </div>

              <Button
                type="primary"
                danger
                htmlType="submit"
                className="w-full h-12 bg-[#BC2228] hover:bg-red-700 text-white"
              >
                Đăng nhập
              </Button>

              <div className="text-center text-sm text-gray-600">
                Bạn chưa có tài khoản?{" "}
                <Link
                  to="/register"
                  className="text-[#BC2228] font-semibold hover:text-red-500"
                >
                  Đăng ký
                </Link>
              </div>
            </Form>
          </div>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img
          src="../src/assets/images/IMG@2x.png"
          alt="Rikkei Jobs Team"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
