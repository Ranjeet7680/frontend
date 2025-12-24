import { ArrowLeft, Users, Layers, Timer, Power } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white p-8 relative">

      {/* Back Button */}
      <button
        onClick={() => navigate("/kiosk")}
        className="absolute top-6 left-6 bg-white/20 backdrop-blur-md p-3 rounded-full hover:bg-white/30 transition"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-xl opacity-90">
          Queue Management Control Panel
        </p>
      </div>

      {/* Stats Section */}
      <div className="max-w-5xl mx-auto grid grid-cols-4 gap-6 mb-12">

        <StatCard
          icon={<Users className="w-8 h-8" />}
          label="Total Waiting"
          value="24"
        />

        <StatCard
          icon={<Layers className="w-8 h-8" />}
          label="Active Counters"
          value="3"
        />

        <StatCard
          icon={<Timer className="w-8 h-8" />}
          label="Avg Wait Time"
          value="6 min"
        />

        <StatCard
          icon={<Power className="w-8 h-8" />}
          label="System Status"
          value="Online"
        />

      </div>

      {/* Actions Section */}
      <div className="max-w-5xl mx-auto grid grid-cols-3 gap-8">

        <AdminAction
          title="Reset Queue"
          desc="Clear all waiting tokens"
          color="bg-red-400 hover:bg-red-300"
        />

        <AdminAction
          title="Manage Counters"
          desc="Enable or disable counters"
          color="bg-yellow-400 hover:bg-yellow-300 text-black"
        />

        <AdminAction
          title="View Reports"
          desc="Daily queue statistics"
          color="bg-green-400 hover:bg-green-300 text-black"
        />

      </div>
    </div>
  );
}

/* ---------- Components ---------- */

const StatCard = ({ icon, label, value }) => (
  <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl p-6 text-center border border-white border-opacity-30 shadow-lg">
    <div className="flex justify-center mb-3 text-yellow-300">
      {icon}
    </div>
    <p className="text-sm opacity-80">{label}</p>
    <p className="text-3xl font-bold mt-1">{value}</p>
  </div>
);

const AdminAction = ({ title, desc, color }) => (
  <button
    className={`${color} rounded-2xl p-8 text-lg font-semibold transition shadow-lg`}
  >
    <p className="text-xl mb-2">{title}</p>
    <p className="text-sm opacity-80">{desc}</p>
  </button>
);
