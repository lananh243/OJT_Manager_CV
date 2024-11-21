export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="text-center px-6 py-10 bg-white rounded-lg shadow-xl">
        <h1 className="text-9xl font-bold text-purple-600">403</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mt-4">
          Truy cập bị từ chối
        </h2>
        <p className="text-gray-600 mt-2">
          Xin lỗi, bạn không có quyền truy cập vào trang này.
        </p>
        <button
          onClick={() => (window.location.href = "/")}
          className="mt-6 px-6 py-3 text-white bg-purple-600 rounded-full shadow-lg hover:bg-purple-700 transition-transform transform hover:scale-105"
        >
          Quay về Trang chủ
        </button>
      </div>
    </div>
  );
}
