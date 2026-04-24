"use client";

import { useState } from "react";
import { supabase } from "../../src/lib/supabaseClient";
import { useRouter } from "next/navigation";


export default function Login() {
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  

  const login = async () => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("employee_id", employeeId)
    .eq("password", password);

  console.log("DATA:", data);
  console.log("ERROR:", error);

  if (!data || data.length === 0) {
    alert("Invalid credentials");
  } else {
   localStorage.setItem("user", JSON.stringify(data[0]));
    router.push("/dashboard");
  }
};

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="p-6 bg-white rounded-xl shadow-lg w-80">
        <h1 className="text-xl font-semibold mb-4 text-center">
          Production COE
        </h1>

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Employee ID"
          onChange={(e) => setEmployeeId(e.target.value)}
        />

        <input
          type="password"
          className="border p-2 w-full mb-3 rounded"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="bg-blue-600 text-white px-4 py-2 w-full rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}