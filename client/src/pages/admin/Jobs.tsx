import React, { useEffect, useState } from 'react';
import MenuAdmin from '../../components/MenuAdmin';
import { Job } from 'src/interface/user/JobList';


export default function Jobs() {
  const [jobs, setJobs] = useState<Job[]>([]); // State to store job data
  const [loading, setLoading] = useState<boolean>(true); // Loading state

  // Fetch jobs from API
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('http://localhost:8080/jobs');
        if (!response.ok) {
          throw new Error('Failed to fetch jobs');
        }
        const data = await response.json();
        setJobs(data);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Render Loading State
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex">
      <div>
        <MenuAdmin />
      </div>

      <div className="w-screen">
        <br />
        <div className="p-7">
          <div className="flex justify-between">
            <h1 className="text-3xl font-bold mb-4">Quản lí việc làm</h1>
            <input
              type="text"
              placeholder="Tìm kiếm ..."
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-red-300 ml-[190px] h-[40px]"
            />
            <select className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-red-300 ml-2 h-[40px]">
              <option value="">Sắp xếp</option>
              <option value="asc">Tăng dần</option>
              <option value="desc">Giảm dần</option>
            </select>
          </div>
          <div className="bg-red-700 w-full h-[1px]"></div>
          <br />
          <table
            border={1}
            className="border border-1 w-full shadow-md rounded-lg border-gray-200"
          >
            <thead>
              <tr className="bg-[#FFF6F7] text-gray-700">
                <td className="px-4 py-3 font-semibold text-[#AB1F24] text-center ">STT</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Tiêu đề</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Mức lương</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Nghề nghiệp</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">
                  Thời gian làm việc
                </td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Yêu cầu</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Trạng thái</td>
                <td className="px-4 py-3 font-semibold text-[#AB1F24]">Hành động</td>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job, index) => (
                <tr key={job.id} className=" border-t border-gray-200 hover:bg-gray-100 ">
                  <td className=' text-center'>{index + 1}</td>
                  <td className="px-4 py-4 text-gray-900">{job.title}</td>
                  <td className="px-4 py-4 text-gray-900">
                    {job.salaryFrom} - {job.salaryTo} USD
                  </td>
                  <td className="px-4 py-4 text-gray-900">{job.profession}</td>
                  <td className="px-4 py-4 text-gray-900">{job.workingTime}</td>
                  <td className="px-4 py-4 text-gray-900">{job.requirement}</td>
                  <td className="px-4 py-4 text-gray-900">{job.status}</td>
                  <td className="flex gap-[10px] text-gray-900">
                    <button className="rounded p-3 bg-red-700 text-white w-[80px] h-[40px]">
                      Sửa
                    </button>
                    <button className="rounded p-3 bg-red-100 w-[80px] h-[40px]">
                      Xóa
                    </button>
                    <button className="rounded p-3 bg-blue-500 text-white w-[100px] h-[40px]">
                      Xem chi tiết
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
