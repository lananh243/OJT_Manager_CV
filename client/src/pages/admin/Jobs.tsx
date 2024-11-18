import React from 'react'
import MenuAdmin from '../../components/MenuAdmin'

export default function Jobs() {
  return (
    <div className='flex'>
        
        <div>
        <MenuAdmin></MenuAdmin>
      </div>

      <div className="w-screen ">
        {/* <HeaderAdmin></HeaderAdmin> */}
        <br />
        <div className="p-7">
          <div className="flex justify-between">
            <h1 className="text-3xl font-bold mb-4">Quản lí việc làm</h1>
            <input
              type="text"
              placeholder="Tìm kiếm ..."
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-red-300 ml-[190px] h-[40px]"
            />
            {/* sắp xếp theo ngày createAt */}
            <select       
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-red-300 ml-2 h-[40px]"
            >
              <option value="">Sắp xếp</option>
              <option value="asc">Tăng dần</option>
              <option value="desc">Giảm dần</option>
            </select>
           
          </div>
          {/* <br /> */}
          <div className="bg-red-700 w-full h-[1px]"></div>
          <br />
          <table
            border={1}
            className=" border border-1 w-full h-[60px]shadow-md rounded-lg  border-gray-200 "
          >
            <thead>
              <tr className="bg-[#FFF6F7] text-gray-700">
                {/* Các cột tiêu đề bảng */}
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">ID</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Tiêu đề</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Địa chỉ</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Mức lương</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">
                  Nghề nghiệp
                </td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">
                  Thời gian làm việc
                </td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Yêu cầu</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Quyền lợi</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">
                  Ngày tạo
                </td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">
                  Ngày hết hạn
                </td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Trạng thái</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Hành động</td>
              </tr>
            </thead>
            <tbody>
             
                <tr  className="hover:bg-gray-100  ">
                  <td className="px-4 py-4 text-gray-900">
                  
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                   
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                  
                  </td>
                  <td className="px-4 py-4 text-gray-900">

                  </td>
                  <td className="px-4 py-4 text-gray-900">
                  
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                  
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                  
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                   
                  </td>
                  <td className="px-4 py-4 text-gray-900">
                  
                  </td>
                  <td className="px-4 py-4 text-gray-900">

                  </td>
                  <td className="px-4 py-4 text-gray-900">
                  
                  </td>
                  

                  <td className="flex  gap-[10px] text-gray-900">
                    <button
                      className="rounded p-3 bg-red-700 text-white w-[80px] h-[40px]  "
                     
                    >
                      Sửa
                    </button>
                    <button
                      className="rounded p-3 bg-red-100  w-[80px] h-[40px]"
                     
                    >
                      Xóa
                    </button>
                   <button>xem chi tiêt</button>
                  </td>
                </tr>
        
            </tbody>
          </table>
        </div>
        <div className="flex justify-center mt-[-10px]">
        
        </div>
      </div>
    </div>
  )
}
