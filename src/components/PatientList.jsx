import { useEffect, useState } from "react";
import api from "../api/axios";
import VitalsForm from "./VitalsForm";

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [vitalsMap, setVitalsMap] = useState({});

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    const res = await api.get("/patients");
    setPatients(res.data);

    // Fetch vitals for each patient
    res.data.forEach(fetchVitals);
  };

  const fetchVitals = async (patient) => {
    const res = await api.get(`/health/${patient._id}`);
    if (res.data.length > 0) {
      setVitalsMap((prev) => ({
        ...prev,
        [patient._id]: res.data[0], // latest vitals
      }));
    }
  };

  return (
    <div className="space-y-6">
      {patients.map((patient) => {
        const vitals = vitalsMap[patient._id];

        return (
          <div key={patient._id} className="card">
            <h4 className="card-title">{patient.name}</h4>
            <p className="text-sm text-slate-600">
              Age: {patient.age} • Gender: {patient.gender}
            </p>

            {/* Vitals Display */}
            {vitals && (
              <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                <div className="bg-slate-50 p-3 rounded-lg">
                  <p className="text-slate-500">BP</p>
                  <p className="font-semibold">{vitals.bp}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg">
                  <p className="text-slate-500">Sugar</p>
                  <p className="font-semibold">{vitals.sugar}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg">
                  <p className="text-slate-500">Pulse</p>
                  <p className="font-semibold">{vitals.pulse}</p>
                </div>
              </div>
            )}

            {/* Add Vitals */}
            <VitalsForm
              patientId={patient._id}
              onAdded={() => fetchVitals(patient)}
            />
          </div>
        );
      })}
    </div>
  );
}
