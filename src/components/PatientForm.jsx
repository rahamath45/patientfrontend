import { useState } from "react";
import api from "../api/axios";

export default function PatientForm() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/patients", form);
    alert("Patient added successfully");
    setForm({ name: "", age: "", gender: "" });
  };

  return (
    <section className="card">
      <h3 className="card-title">Add New Patient</h3>

      <form onSubmit={submit} className="space-y-4">
        <input
          className="form-input"
          placeholder="Patient Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="form-input"
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />

        <select
          className="form-input"
          value={form.gender}
          onChange={(e) => setForm({ ...form, gender: e.target.value })}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <button className="primary-btn w-full">
          Save Patient
        </button>
      </form>
    </section>
  );
}
