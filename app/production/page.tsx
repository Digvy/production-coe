"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../src/lib/supabaseClient";

export default function Production() {
  const [employeeId, setEmployeeId] = useState("");
  const [shift, setShift] = useState("Shift 1");
  const [output, setOutput] = useState("");
  const [records, setRecords] = useState<any[]>([]);

  const fetchData = async () => {
    const { data } = await supabase
      .from("production_logs")
      .select("*")
      .order("date", { ascending: false });

    if (data) setRecords(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const submit = async () => {
    const { error } = await supabase.from("production_logs").insert([
      {
        employee_id: employeeId,
        shift: shift,
        output: Number(output),
        date: new Date(),
      },
    ]);

    if (error) {
      alert("Error saving production");
    } else {
      alert("Saved");
      setEmployeeId("");
      setOutput("");
      fetchData();
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Production Log</h1>

      <input
        value={employeeId}
        placeholder="Employee ID"
        className="border p-2 mb-2 block"
        onChange={(e) => setEmployeeId(e.target.value)}
      />

      <select
        value={shift}
        className="border p-2 mb-2 block"
        onChange={(e) => setShift(e.target.value)}
      >
        <option>Shift 1</option>
        <option>Shift 2</option>
      </select>

      <input
        value={output}
        placeholder="Output"
        className="border p-2 mb-2 block"
        onChange={(e) => setOutput(e.target.value)}
      />

      <button
        onClick={submit}
        className="bg-blue-600 text-white px-4 py-2 mb-6"
      >
        Submit
      </button>

      <h2 className="text-xl mb-2">Production Records</h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Employee</th>
            <th className="border p-2">Shift</th>
            <th className="border p-2">Output</th>
            <th className="border p-2">Date</th>
          </tr>
        </thead>

        <tbody>
          {records.map((r, i) => (
            <tr key={i}>
              <td className="border p-2">{r.employee_id}</td>
              <td className="border p-2">{r.shift}</td>
              <td className="border p-2">{r.output}</td>
              <td className="border p-2">
                {new Date(r.date).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}