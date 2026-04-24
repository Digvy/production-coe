"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../src/lib/supabaseClient";

export default function Attendance() {
  const [employeeId, setEmployeeId] = useState("");
  const [status, setStatus] = useState("Present");
  const [records, setRecords] = useState<any[]>([]);

  // ✅ Fetch data (THIS WAS MISSING)
  const fetchData = async () => {
    const { data } = await supabase
      .from("attendance")
      .select("*")
      .order("date", { ascending: false });

    if (data) {
      setRecords(data);
    }
  };

  // ✅ Correct useEffect (no changing dependency)
  useEffect(() => {
    fetchData();
  }, []);

  const submitAttendance = async () => {
    const { error } = await supabase.from("attendance").insert([
      {
        employee_id: employeeId,
        date: new Date(),
        status: status,
      },
    ]);

    if (error) {
      alert("Error saving attendance");
    } else {
      alert("Attendance saved");

      setEmployeeId("");
      setStatus("Present");

      await fetchData(); // refresh table
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Attendance</h1>

      {/* Input */}
      <input
        value={employeeId}
        className="border p-2 mb-3 block"
        placeholder="Employee ID"
        onChange={(e) => setEmployeeId(e.target.value)}
      />

      <select
        value={status}
        className="border p-2 mb-3 block"
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Present</option>
        <option>Absent</option>
      </select>

      <button
        onClick={submitAttendance}
        className="bg-green-600 text-white px-4 py-2 mb-6"
      >
        Submit
      </button>

      {/* Table */}
      <h2 className="text-xl mb-2">Attendance Records</h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Employee ID</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>

        <tbody>
          {records.map((item, index) => (
            <tr key={index}>
              <td className="border p-2">{item.employee_id}</td>
              <td className="border p-2">
                {new Date(item.date).toLocaleDateString()}
              </td>
              <td className="border p-2">{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}