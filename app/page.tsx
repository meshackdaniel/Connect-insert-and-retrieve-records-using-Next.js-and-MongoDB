import { fetchStaffs } from '@/lib/data';
import React from 'react'

const Home = async () => {
  const staffs = await fetchStaffs();
  return (
    <div className="flex m-4">
      <div className="basis-1/5">
        <div className="text-white bg-blue-500 h-40 flex items-center rounded-lg">
          <h1 className="text-center font-bold text-2xl w-full">STAFF DATA</h1>
        </div>
        <a
          href=""
          className="bg-blue-100 mt-3 text-blue-600 font-semibold rounded-md p-2 block"
        >
          Home
        </a>
        <a href="" className="font-semibold rounded-md p-2 block">
          Salaries
        </a>
        <a href="" className="font-semibold rounded-md p-2 block">
          Status
        </a>
      </div>
      <div className="my-10 mx-15">
        <p className="uppercase font-bold text-3xl">Staff List</p>
        <div className="mt-10">
          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Staff
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Email
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Date dateJoined
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {staffs.map((s, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap flex items-center gap-3">
                        <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 font-semibold">
                          {s.name
                            .split(" ")
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join("")}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {s.name}
                          </div>
                          <div className="text-xs text-gray-500">{s.role}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        <a
                          href={`mailto:${s.email}`}
                          className="hover:underline"
                        >
                          {s.email}
                        </a>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {s.dateJoined}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={
                            "inline-flex px-3 py-1 rounded-full text-sm font-semibold " +
                            (s.status === "active"
                              ? "bg-green-100 text-green-800"
                              : s.status === "on_leave"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-800")
                          }
                        >
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home