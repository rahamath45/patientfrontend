import { useState } from "react";
import api from "../api/axios";

export default function VitalsForm({ patientId, onAdded }) {
  const [vitals, setVitals] = useState({
    bp: "",
    sugar: "",
    pulse: "",
  });

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/health", { ...vitals, patientId });

    setVitals({ bp: "", sugar: "", pulse: "" });
    if (onAdded) onAdded(); // safe call
  };

  return (
    <form onSubmit={submit} className="mt-4 grid grid-cols-4 gap-3">
      <input
        className="form-input"
        placeholder="BP"
        value={vitals.bp}
        onChange={(e) =>
          setVitals({ ...vitals, bp: e.target.value })
        }
      />
      <input
        className="form-input"
        placeholder="Sugar"
        value={vitals.sugar}
        onChange={(e) =>
          setVitals({ ...vitals, sugar: e.target.value })
        }
      />
      <input
        className="form-input"
        placeholder="Pulse"
        value={vitals.pulse}
        onChange={(e) =>
          setVitals({ ...vitals, pulse: e.target.value })
        }
      />
      <button className="primary-btn">Save</button>
    </form>
  );
}
