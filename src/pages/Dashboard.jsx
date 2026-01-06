import PatientForm from "../components/PatientForm";
import PatientList from "../components/PatientList";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-100">
      
      {/* Hero / Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Patient Monitoring Dashboard
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Track patient details and vitals in real time
            </p>
          </div>

          <img
            src="https://cdn-icons-png.flaticon.com/512/4320/4320371.png"
            alt="Healthcare"
            className="w-12 h-12 opacity-80"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500">Total Patients</p>
          <h3 className="text-2xl font-semibold text-slate-900 mt-2">
            --
          </h3>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500">Vitals Recorded Today</p>
          <h3 className="text-2xl font-semibold text-slate-900 mt-2">
            --
          </h3>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500">System Status</p>
          <h3 className="text-lg font-medium text-green-600 mt-2">
            Operational
          </h3>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 pb-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Patient Form */}
        <div className="lg:col-span-1 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Register New Patient
          </h2>
          <PatientForm />
        </div>

        {/* Patient List */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Patient Records
          </h2>
          <PatientList />
        </div>

      </section>
    </main>
  );
}
