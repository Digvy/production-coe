"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../src/lib/supabaseClient";

export default function Issues() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [records, setRecords] = useState<any[]>([]);

  const fetchData = async () => {
    const { data } = await supabase
      .from("issues")
      .select("*")
      .order("date", { ascending: false });

    if (data) setRecords(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const submit = async () => {
    const { error } = await supabase.from("issues").insert([
      {
        title,
        description: desc,
        status: "Open",
        created_by: "EMP001",
        owner: "Unassigned",
        date: new Date(),
      },
    ]);

    if (error) {
      alert("Error saving issue");
    } else {
      alert("Issue logged");
      setTitle("");
      setDesc("");
      fetchData();
    }
  };

  // 🔥 Update status
  const updateStatus = async (id: string, newStatus: string) => {
    await supabase
      .from("issues")
      .update({ status: newStatus })
      .eq("id", id);

    fetchData();
  };

  // 🔥 Assign owner
  const assignOwner = async (id: string, owner: string) => {
    await supabase
      .from("issues")
      .update({ owner })
      .eq("id", id);

    fetchData();
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Issue Tracker</h1>

      {/* Form */}
      <input
        value={title}
        placeholder="Issue Title"
        className="border p-2 mb-2 block"
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        value={desc}
        placeholder="Description"
        className="border p-2 mb-2 block"
        onChange={(e) => setDesc(e.target.value)}
      />

      <button
        onClick={submit}
        className="bg-red-600 text-white px-4 py-2 mb-6"
      >
        Log Issue
      </button>

      {/* Table */}
      <h2 className="text-xl mb-2">Issues</h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Title</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Owner</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td className="border p-2">{r.title}</td>

              <td className="border p-2">
                <select
                  value={r.status}
                  onChange={(e) =>
                    updateStatus(r.id, e.target.value)
                  }
                >
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Closed</option>
                </select>
              </td>

              <td className="border p-2">
                <input
                  value={r.owner || ""}
                  onChange={(e) =>
                    assignOwner(r.id, e.target.value)
                  }
                />
              </td>

              <td className="border p-2">
                {new Date(r.date).toLocaleDateString()}
              </td>

              <td className="border p-2">
                Update
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}