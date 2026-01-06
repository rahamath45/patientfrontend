import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/auth/register", form);
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form className="auth-card" onSubmit={submit}>
        <h2 className="auth-title">Create Account</h2>

        <input
          className="auth-input"
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="auth-input"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          className="auth-input"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="primary-btn w-full mt-4">
          Create Account
        </button>

        <p className="text-sm text-slate-600 mt-4">
          Already have an account?{" "}
          <Link to="/" className="text-primary font-medium">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
