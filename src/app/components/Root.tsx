import { Link, Outlet, useLocation } from "react-router";
import { Sprout, LayoutDashboard, MapPin, Calendar, TrendingUp, Droplet, Bell, ChevronRight } from "lucide-react";
import { cn } from "./ui/utils";

export default function Root() {
  const location = useLocation();

  const navigation = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard, description: "Ringkasan statistik" },
    { name: "Monitoring Lahan", path: "/monitoring", icon: MapPin, description: "Kondisi real-time" },
    { name: "Jadwal Panen", path: "/jadwal", icon: Calendar, description: "Rencana panen" },
    { name: "Prediksi Panen", path: "/prediksi", icon: TrendingUp, description: "Estimasi hasil" },
    { name: "Kalkulator Pupuk", path: "/pupuk", icon: Droplet, description: "Kebutuhan nutrisi" },
  ];

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--background)", fontFamily: "var(--font-family)" }}>
      {/* Sidebar */}
      <div
        className="w-72 flex flex-col flex-shrink-0 relative overflow-hidden"
        style={{ background: "linear-gradient(175deg, #0d2b1a 0%, #0f3321 50%, #0a2415 100%)" }}
      >
        {/* Decorative orbs */}
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #4ade80 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-32 left-0 w-40 h-40 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #86efac 0%, transparent 70%)", transform: "translate(-30%, 0)" }} />

        {/* Logo */}
        <div className="px-6 pt-7 pb-6 relative">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #4ade80 0%, #16a34a 100%)", boxShadow: "0 4px 16px rgba(74, 222, 128, 0.35)" }}
            >
              <Sprout className="w-6 h-6" style={{ color: "#0d2b1a" }} />
            </div>
            <div>
              <h1 className="font-bold text-white" style={{ fontSize: "1.25rem", letterSpacing: "-0.02em" }}>AgriTrack</h1>
              <p style={{ fontSize: "0.7rem", color: "#4ade80", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}>Manajemen Padi</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mx-6 mb-4 h-px" style={{ background: "rgba(74, 222, 128, 0.15)" }} />

        {/* Nav label */}
        <p className="px-6 mb-2" style={{ fontSize: "0.65rem", color: "#4ade80", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, opacity: 0.7 }}>Menu Utama</p>

        {/* Navigation */}
        <nav className="flex-1 px-3 pb-4 space-y-1 overflow-y-auto relative">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <li key={item.path} className="list-none">
                <Link
                  to={item.path}
                  className={cn(
                    "flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative",
                    isActive
                      ? "text-white"
                      : "text-emerald-200/70 hover:text-white"
                  )}
                  style={isActive ? {
                    background: "linear-gradient(135deg, rgba(74,222,128,0.2) 0%, rgba(22,163,74,0.15) 100%)",
                    boxShadow: "inset 0 0 0 1px rgba(74,222,128,0.25)",
                  } : {}}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full" style={{ background: "#4ade80" }} />
                  )}
                  <div
                    className={cn("w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200")}
                    style={isActive
                      ? { background: "rgba(74,222,128,0.2)" }
                      : { background: "rgba(255,255,255,0.05)" }
                    }
                  >
                    <Icon className="w-4 h-4" style={{ color: isActive ? "#4ade80" : "inherit" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p style={{ fontSize: "0.875rem", fontWeight: isActive ? 600 : 500 }}>{item.name}</p>
                    <p style={{ fontSize: "0.7rem", color: isActive ? "rgba(74,222,128,0.7)" : "rgba(209,250,229,0.4)", lineHeight: 1.2 }}>{item.description}</p>
                  </div>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#4ade80" }} />}
                </Link>
              </li>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="mx-6 mb-4 h-px" style={{ background: "rgba(74, 222, 128, 0.15)" }} />

        {/* User Info */}
        <div className="px-4 pb-6 relative">
          <div
            className="flex items-center gap-3 p-3 rounded-xl"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(74,222,128,0.12)" }}
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #4ade80, #16a34a)" }}
            >
              <span style={{ color: "#0d2b1a", fontSize: "0.8rem", fontWeight: 700 }}>PT</span>
            </div>
            <div className="flex-1 min-w-0">
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "#ffffff" }} className="truncate">Petani Teguh</p>
              <p style={{ fontSize: "0.68rem", color: "rgba(209,250,229,0.5)" }} className="truncate">petani@agritrack.id</p>
            </div>
            <Bell className="w-4 h-4 flex-shrink-0" style={{ color: "rgba(209,250,229,0.4)" }} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto" style={{ fontFamily: "var(--font-family)" }}>
        <Outlet />
      </div>
    </div>
  );
}
