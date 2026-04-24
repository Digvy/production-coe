"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../src/lib/supabaseClient";

export default function Dashboard() {
  // Production
  const [totalOutput, setTotalOutput] = useState(0);
  const [shift1, setShift1] = useState(0);
  const [shift2, setShift2] = useState(0);
  const [topOperators, setTopOperators] = useState<any[]>([]);

  // Attendance
  const [totalAtt, setTotalAtt] = useState(0);
  const [present, setPresent] = useState(0);
  const [absent, setAbsent] = useState(0);

  // Issues
  const [openIssues, setOpenIssues] = useState(0);
  const [closedIssues, setClosedIssues] = useState(0);
  const [agingIssues, setAgingIssues] = useState(0);

  useEffect(() => {
    fetchProduction();
    fetchAttendance();
    fetchIssues();
  }, []);

  // 🔹 Production
  const fetchProduction = async () => {
    const { data } = await supabase.from("production_logs").select("*");

    if (data) {
      const total = data.reduce((s, i) => s + (i.output || 0), 0);
      setTotalOutput(total);

      const s1 = data
        .filter((d) => d.shift === "Shift 1")
        .reduce((s, i) => s + i.output, 0);

      const s2 = data
        .filter((d) => d.shift === "Shift 2")
        .reduce((s, i) => s + i.output, 0);

      setShift1(s1);
      setShift2(s2);

      const map: any = {};
      data.forEach((d) => {
        map[d.employee_id] = (map[d.employee_id] || 0) + d.output;
      });

      const sorted = Object.entries(map)
        .map(([emp, out]) => ({ emp, out }))
        .sort((a: any, b: any) => b.out - a.out);

      setTopOperators(sorted.slice(0, 5));
    }
  };

  // 🔹 Attendance
  const fetchAttendance = async () => {
    const { data } = await supabase.from("attendance").select("*");

    if (data) {
      setTotalAtt(data.length);
      setPresent(data.filter((d) => d.status === "Present").length);
      setAbsent(data.filter((d) => d.status === "Absent").length);
    }
  };

  // 🔹 Issues
  const fetchIssues = async () => {
    const { data } = await supabase.from("issues").select("*");

    if (data) {
      const open = data.filter((i) => i.status === "Open").length;
      const closed = data.filter((i) => i.status === "Closed").length;

      const now = new Date();

      const aging = data.filter((i) => {
        const issueDate = new Date(i.date);
        const diff =
          (now.getTime() - issueDate.getTime()) /
          (1000 * 60 * 60 * 24);

        return diff > 2 && i.status !== "Closed";
      }).length;

      setOpenIssues(open);
      setClosedIssues(closed);
      setAgingIssues(aging);
    }
  };

  const percent =
    totalAtt === 0 ? 0 : Math.round((present / totalAtt) * 100);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Production COE Dashboard
      </h1>

      {/* Attendance */}
      <h2 className="text-xl mb-3">Attendance</h2>
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 shadow rounded">
          Total: {totalAtt}
        </div>
        <div className="bg-green-100 p-4 rounded">
          Present: {present}
        </div>
        <div className="bg-red-100 p-4 rounded">
          Absent: {absent}
        </div>
        <div className="bg-blue-100 p-4 rounded">
          {percent}%
        </div>
      </div>

      {/* Production */}
      <h2 className="text-xl mb-3">Production</h2>
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-100 p-4 rounded">
          Total Output: {totalOutput}
        </div>
        <div className="bg-green-100 p-4 rounded">
          Shift 1: {shift1}
        </div>
        <div className="bg-yellow-100 p-4 rounded">
          Shift 2: {shift2}
        </div>
      </div>

      {/* Issues */}
      <h2 className="text-xl mt-8 mb-3">Issues</h2>
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-red-100 p-4 rounded">
          Open Issues: {openIssues}
        </div>
        <div className="bg-green-100 p-4 rounded">
          Closed Issues: {closedIssues}
        </div>
        <div className="bg-yellow-100 p-4 rounded">
          Aging Issues (&gt; 2 days): {agingIssues}
        </div>
      </div>

      {/* Top Operators */}
      <h2 className="text-xl mb-3">Top Operators</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Employee</th>
            <th className="border p-2">Output</th>
          </tr>
        </thead>
        <tbody>
          {topOperators.map((op, i) => (
            <tr key={i}>
              <td className="border p-2">{op.emp}</td>
              <td className="border p-2">{op.out}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}