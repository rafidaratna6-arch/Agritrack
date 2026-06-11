{/* MARKER-MAKE-KIT-INVOKED */}
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { MapPin, Calendar, TrendingUp, Droplets, Sprout, AlertCircle, ArrowUpRight, Sun, Wind } from "lucide-react";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

export default function Dashboard() {
  const stats = [
    {
      title: "Total Lahan",
      value: "12.5",
      unit: "hektar",
      change: "+0.5 ha bulan ini",
      icon: MapPin,
      gradient: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)",
      bgLight: "#eff6ff",
      iconColor: "#2563eb",
    },
    {
      title: "Panen Mendatang",
      value: "45",
      unit: "hari lagi",
      change: "Sawah Timur C siap 5 hari",
      icon: Calendar,
      gradient: "linear-gradient(135deg, #166534 0%, #16a34a 100%)",
      bgLight: "#f0fdf4",
      iconColor: "#16a34a",
    },
    {
      title: "Prediksi Hasil",
      value: "62.5",
      unit: "ton",
      change: "+8% dari musim lalu",
      icon: TrendingUp,
      gradient: "linear-gradient(135deg, #6d28d9 0%, #7c3aed 100%)",
      bgLight: "#f5f3ff",
      iconColor: "#7c3aed",
    },
    {
      title: "Kelembaban Rata-rata",
      value: "75",
      unit: "%",
      change: "Kondisi optimal",
      icon: Droplets,
      gradient: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 100%)",
      bgLight: "#f0f9ff",
      iconColor: "#0ea5e9",
    },
  ];

  const productivityData = [
    { bulan: "Jan", hasil: 4.2 },
    { bulan: "Feb", hasil: 4.5 },
    { bulan: "Mar", hasil: 4.8 },
    { bulan: "Apr", hasil: 5.2 },
    { bulan: "Mei", hasil: 5.5 },
    { bulan: "Jun", hasil: 5.0 },
  ];

  const fieldStatusData = [
    { name: "Panen Siap", value: 3, color: "#16a34a" },
    { name: "Perawatan", value: 5, color: "#f59e0b" },
    { name: "Baru Tanam", value: 2, color: "#3b82f6" },
  ];

  const activeFields = [
    {
      id: "L001",
      name: "Sawah Utara A",
      area: "2.5 ha",
      variety: "IR64",
      plantDate: "15 Feb 2026",
      harvestDate: "18 Jul 2026",
      status: "Perawatan",
      progress: 65,
    },
    {
      id: "L002",
      name: "Sawah Selatan B",
      area: "3.0 ha",
      variety: "Ciherang",
      plantDate: "20 Mar 2026",
      harvestDate: "22 Agu 2026",
      status: "Perawatan",
      progress: 45,
    },
    {
      id: "L003",
      name: "Sawah Timur C",
      area: "1.8 ha",
      variety: "Pandan Wangi",
      plantDate: "05 Jan 2026",
      harvestDate: "09 Jun 2026",
      status: "Panen Siap",
      progress: 98,
    },
  ];

  const notifications = [
    {
      type: "warning",
      message: "Sawah Utara A membutuhkan pupuk dalam 3 hari",
      time: "2 jam lalu",
      color: "#f59e0b",
      bg: "#fffbeb",
    },
    {
      type: "info",
      message: "Prediksi cuaca: Hujan ringan besok",
      time: "5 jam lalu",
      color: "#3b82f6",
      bg: "#eff6ff",
    },
    {
      type: "success",
      message: "Sawah Timur C siap dipanen!",
      time: "1 hari lalu",
      color: "#16a34a",
      bg: "#f0fdf4",
    },
  ];

  const weather = [
    { label: "Suhu", value: "28°C", icon: Sun, color: "#f59e0b" },
    { label: "Angin", value: "12 km/j", icon: Wind, color: "#6366f1" },
    { label: "Kelembaban", value: "75%", icon: Droplets, color: "#0ea5e9" },
  ];

  return (
    <div style={{ fontFamily: "var(--font-family)" }}>
      {/* Hero Header */}
      <div
        className="relative overflow-hidden px-8 pt-8 pb-7"
        style={{ background: "linear-gradient(135deg, #0d2b1a 0%, #134e21 60%, #0f3d1c 100%)" }}
      >
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #4ade80 0%, transparent 70%)" }} />
          <div className="absolute -left-8 bottom-0 w-56 h-56 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #86efac 0%, transparent 70%)" }} />
        </div>

        <div className="relative flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span style={{ fontSize: "0.72rem", color: "#4ade80", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>Sistem Aktif</span>
            </div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Selamat Pagi, Pak Teguh! 👋
            </h1>
            <p style={{ color: "rgba(209,250,229,0.65)", marginTop: "0.4rem", fontSize: "0.9rem" }}>
              Senin, 4 Juni 2026 — Musim Tanam Kedua 2026
            </p>
          </div>

          {/* Weather Widget */}
          <div
            className="hidden md:flex items-center gap-4 px-5 py-3 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(74,222,128,0.2)", backdropFilter: "blur(8px)" }}
          >
            {weather.map((w) => {
              const Icon = w.icon;
              return (
                <div key={w.label} className="flex items-center gap-2">
                  <Icon className="w-4 h-4" style={{ color: w.color }} />
                  <div>
                    <p style={{ fontSize: "0.65rem", color: "rgba(209,250,229,0.5)", lineHeight: 1 }}>{w.label}</p>
                    <p style={{ fontSize: "0.85rem", color: "#ffffff", fontWeight: 600 }}>{w.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="rounded-2xl p-5 relative overflow-hidden group cursor-pointer"
                style={{ background: "#ffffff", boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(22,101,52,0.06)", border: "1px solid rgba(22,101,52,0.08)", transition: "box-shadow 0.2s, transform 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(22,101,52,0.14)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(22,101,52,0.06)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
              >
                {/* Colored accent bar at top */}
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: stat.gradient }} />

                <div className="flex items-start justify-between pt-1">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: stat.bgLight }}
                  >
                    <Icon className="w-5 h-5" style={{ color: stat.iconColor }} />
                  </div>
                  <ArrowUpRight className="w-4 h-4 opacity-30" />
                </div>

                <div className="mt-4">
                  <p style={{ fontSize: "0.75rem", color: "#5a7a64", fontWeight: 500, marginBottom: "0.25rem" }}>{stat.title}</p>
                  <div className="flex items-baseline gap-1.5">
                    <span style={{ fontSize: "2rem", fontWeight: 800, color: "#0f1f14", letterSpacing: "-0.04em", lineHeight: 1 }}>{stat.value}</span>
                    <span style={{ fontSize: "0.8rem", color: "#5a7a64", fontWeight: 500 }}>{stat.unit}</span>
                  </div>
                  <p style={{ fontSize: "0.7rem", color: stat.iconColor, marginTop: "0.4rem", fontWeight: 500 }}>{stat.change}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Productivity Chart - wider */}
          <div className="lg:col-span-3 rounded-2xl bg-white p-6" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(22,101,52,0.06)", border: "1px solid rgba(22,101,52,0.08)" }}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14" }}>Produktivitas</h3>
                <p style={{ fontSize: "0.75rem", color: "#5a7a64" }}>ton/ha per bulan</p>
              </div>
              <span
                className="px-3 py-1 rounded-full"
                style={{ background: "#f0fdf4", color: "#16a34a", fontSize: "0.72rem", fontWeight: 600 }}
              >
                2026
              </span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={productivityData}>
                <defs>
                  <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#16a34a" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#16a34a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,101,52,0.07)" vertical={false} />
                <XAxis dataKey="bulan" tick={{ fontSize: 11, fill: "#5a7a64" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#5a7a64" }} axisLine={false} tickLine={false} domain={[3.5, 6]} />
                <Tooltip
                  contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", fontSize: "12px" }}
                  cursor={{ stroke: "rgba(22,163,74,0.15)", strokeWidth: 2 }}
                />
                <Line type="monotone" dataKey="hasil" stroke="#16a34a" strokeWidth={2.5} dot={{ fill: "#16a34a", r: 4, strokeWidth: 2, stroke: "#fff" }} activeDot={{ r: 6, fill: "#16a34a", stroke: "#fff", strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Field Status Pie Chart */}
          <div className="lg:col-span-2 rounded-2xl bg-white p-6" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(22,101,52,0.06)", border: "1px solid rgba(22,101,52,0.08)" }}>
            <div className="mb-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14" }}>Status Lahan</h3>
              <p style={{ fontSize: "0.75rem", color: "#5a7a64" }}>10 lahan aktif</p>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={fieldStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {fieldStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {fieldStatusData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                    <span style={{ fontSize: "0.75rem", color: "#5a7a64" }}>{item.name}</span>
                  </div>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#0f1f14" }}>{item.value} lahan</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Active Fields and Notifications */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Active Fields */}
          <div className="lg:col-span-2 rounded-2xl bg-white p-6" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(22,101,52,0.06)", border: "1px solid rgba(22,101,52,0.08)" }}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14" }}>Lahan Aktif</h3>
                <p style={{ fontSize: "0.75rem", color: "#5a7a64" }}>{activeFields.length} lahan dalam pemantauan</p>
              </div>
            </div>
            <div className="space-y-3">
              {activeFields.map((field) => (
                <div
                  key={field.id}
                  className="rounded-xl p-4 transition-colors"
                  style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.08)" }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h4 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#0f1f14" }}>{field.name}</h4>
                        <span
                          className="px-2 py-0.5 rounded-full"
                          style={{
                            fontSize: "0.65rem",
                            fontWeight: 700,
                            background: field.status === "Panen Siap" ? "#f0fdf4" : "#fffbeb",
                            color: field.status === "Panen Siap" ? "#16a34a" : "#d97706",
                            border: `1px solid ${field.status === "Panen Siap" ? "rgba(22,163,74,0.2)" : "rgba(217,119,6,0.2)"}`,
                          }}
                        >
                          {field.status}
                        </span>
                      </div>
                      <p style={{ fontSize: "0.72rem", color: "#5a7a64" }}>
                        {field.id} · {field.area} · {field.variety}
                      </p>
                    </div>
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: field.status === "Panen Siap" ? "#f0fdf4" : "#fffbeb" }}
                    >
                      <Sprout className="w-4 h-4" style={{ color: field.status === "Panen Siap" ? "#16a34a" : "#d97706" }} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="text-xs">
                      <span style={{ color: "#5a7a64" }}>Tanam: </span>
                      <span style={{ fontWeight: 600, color: "#0f1f14" }}>{field.plantDate}</span>
                    </div>
                    <div className="text-xs">
                      <span style={{ color: "#5a7a64" }}>Panen: </span>
                      <span style={{ fontWeight: 600, color: "#0f1f14" }}>{field.harvestDate}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span style={{ fontSize: "0.7rem", color: "#5a7a64" }}>Progres Tanam</span>
                      <span style={{ fontSize: "0.75rem", fontWeight: 700, color: field.progress >= 90 ? "#16a34a" : "#0f1f14" }}>{field.progress}%</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(22,101,52,0.1)" }}>
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${field.progress}%`,
                          background: field.progress >= 90
                            ? "linear-gradient(90deg, #16a34a, #4ade80)"
                            : "linear-gradient(90deg, #0ea5e9, #38bdf8)"
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="rounded-2xl bg-white p-6" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(22,101,52,0.06)", border: "1px solid rgba(22,101,52,0.08)" }}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14" }}>Notifikasi</h3>
                <p style={{ fontSize: "0.75rem", color: "#5a7a64" }}>3 pesan terbaru</p>
              </div>
              <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "#16a34a" }}>
                <span style={{ fontSize: "0.6rem", color: "#fff", fontWeight: 700 }}>3</span>
              </div>
            </div>
            <div className="space-y-3">
              {notifications.map((notif, index) => (
                <div
                  key={index}
                  className="flex gap-3 p-3 rounded-xl"
                  style={{ background: notif.bg, border: `1px solid ${notif.color}22` }}
                >
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: notif.color }} />
                  <div className="flex-1 min-w-0">
                    <p style={{ fontSize: "0.78rem", color: "#0f1f14", fontWeight: 500, lineHeight: 1.4 }}>{notif.message}</p>
                    <p style={{ fontSize: "0.68rem", color: notif.color, marginTop: "0.25rem", fontWeight: 500 }}>{notif.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="mt-5 pt-5" style={{ borderTop: "1px solid rgba(22,101,52,0.08)" }}>
              <p style={{ fontSize: "0.72rem", color: "#5a7a64", marginBottom: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>Ringkasan Cepat</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Lahan Sehat", value: "8/10", color: "#16a34a" },
                  { label: "Butuh Pupuk", value: "2", color: "#f59e0b" },
                  { label: "Siap Panen", value: "1", color: "#7c3aed" },
                  { label: "Baru Tanam", value: "2", color: "#0ea5e9" },
                ].map((item) => (
                  <div key={item.label} className="p-2.5 rounded-lg text-center" style={{ background: "#f8faf8" }}>
                    <p style={{ fontSize: "1.1rem", fontWeight: 800, color: item.color }}>{item.value}</p>
                    <p style={{ fontSize: "0.62rem", color: "#5a7a64", fontWeight: 500 }}>{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
