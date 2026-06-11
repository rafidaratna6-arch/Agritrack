import { useState } from "react";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Calendar as CalendarIcon, Clock, MapPin, CheckCircle2, AlertCircle } from "lucide-react";
import { PageHeader } from "./PageHeader";

export default function HarvestSchedule() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const harvestSchedule = [
    { id: "L003", fieldName: "Sawah Timur C", variety: "Pandan Wangi", area: 1.8, plantDate: "2026-01-05", harvestDate: "2026-06-09", estimatedYield: 9.0, daysUntilHarvest: 5, status: "Siap Panen", priority: "high" },
    { id: "L001", fieldName: "Sawah Utara A", variety: "IR64", area: 2.5, plantDate: "2026-02-15", harvestDate: "2026-07-18", estimatedYield: 12.5, daysUntilHarvest: 45, status: "Terjadwal", priority: "medium" },
    { id: "L002", fieldName: "Sawah Selatan B", variety: "Ciherang", area: 3.0, plantDate: "2026-03-20", harvestDate: "2026-08-22", estimatedYield: 15.0, daysUntilHarvest: 80, status: "Terjadwal", priority: "low" },
    { id: "L004", fieldName: "Sawah Barat D", variety: "IR64", area: 2.2, plantDate: "2026-04-10", harvestDate: "2026-09-12", estimatedYield: 11.0, daysUntilHarvest: 101, status: "Terjadwal", priority: "low" },
  ];

  const timelineMonths = [
    { month: "Jun 2026", schedules: [harvestSchedule[0]], color: "#dc2626" },
    { month: "Jul 2026", schedules: [harvestSchedule[1]], color: "#d97706" },
    { month: "Agu 2026", schedules: [harvestSchedule[2]], color: "#16a34a" },
    { month: "Sep 2026", schedules: [harvestSchedule[3]], color: "#0ea5e9" },
  ];

  const getStatusStyle = (status: string) => {
    return status === "Siap Panen"
      ? { bg: "#f0fdf4", color: "#16a34a", border: "rgba(22,163,74,0.25)" }
      : { bg: "#eff6ff", color: "#2563eb", border: "rgba(37,99,235,0.25)" };
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high": return <AlertCircle className="w-4 h-4" style={{ color: "#dc2626" }} />;
      case "medium": return <Clock className="w-4 h-4" style={{ color: "#d97706" }} />;
      default: return <CheckCircle2 className="w-4 h-4" style={{ color: "#2563eb" }} />;
    }
  };

  const cardStyle = {
    background: "#ffffff",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(22,101,52,0.06)",
    border: "1px solid rgba(22,101,52,0.08)",
    borderRadius: "1rem",
  };

  const summaryStats = [
    { label: "Total Jadwal Panen", value: harvestSchedule.length.toString(), icon: CalendarIcon, iconBg: "#eff6ff", iconColor: "#2563eb" },
    { label: "Siap Panen Sekarang", value: "1", icon: CheckCircle2, iconBg: "#f0fdf4", iconColor: "#16a34a" },
    { label: "Estimasi Total Hasil", value: "47.5 ton", icon: MapPin, iconBg: "#f5f3ff", iconColor: "#7c3aed" },
  ];

  return (
    <div style={{ fontFamily: "var(--font-family)" }}>
      <PageHeader
        title="Jadwal Panen"
        subtitle="Kelola dan pantau jadwal panen semua lahan padi Anda"
        icon={CalendarIcon}
      />

      <div className="p-8 space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {summaryStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="p-5 flex items-center gap-4" style={cardStyle}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: stat.iconBg }}>
                  <Icon className="w-5 h-5" style={{ color: stat.iconColor }} />
                </div>
                <div>
                  <p style={{ fontSize: "0.72rem", color: "#5a7a64", fontWeight: 500 }}>{stat.label}</p>
                  <p style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f1f14", letterSpacing: "-0.03em" }}>{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Schedule List and Timeline */}
          <div className="lg:col-span-2" style={{ ...cardStyle, overflow: "hidden" }}>
            <div className="p-5 pb-0">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14" }}>Daftar Jadwal</h3>
            </div>
            <div className="p-5">
              <Tabs defaultValue="list">
                <TabsList className="grid w-full grid-cols-2 mb-5" style={{ background: "#f0f7f2" }}>
                  <TabsTrigger value="list" style={{ fontSize: "0.82rem" }}>Daftar</TabsTrigger>
                  <TabsTrigger value="timeline" style={{ fontSize: "0.82rem" }}>Timeline</TabsTrigger>
                </TabsList>

                <TabsContent value="list" className="space-y-3">
                  {harvestSchedule.map((schedule) => {
                    const statusStyle = getStatusStyle(schedule.status);
                    return (
                      <div
                        key={schedule.id}
                        className="rounded-xl p-4 transition-all"
                        style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.08)" }}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-0.5">
                              <h4 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#0f1f14" }}>{schedule.fieldName}</h4>
                              <span className="px-2 py-0.5 rounded-full" style={{ fontSize: "0.65rem", fontWeight: 700, background: statusStyle.bg, color: statusStyle.color, border: `1px solid ${statusStyle.border}` }}>
                                {schedule.status}
                              </span>
                            </div>
                            <p style={{ fontSize: "0.72rem", color: "#5a7a64" }}>
                              {schedule.id} · {schedule.area} ha · {schedule.variety}
                            </p>
                          </div>
                          {getPriorityIcon(schedule.priority)}
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-3">
                          {[
                            { label: "Tanggal Tanam", val: new Date(schedule.plantDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) },
                            { label: "Tanggal Panen", val: new Date(schedule.harvestDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) },
                          ].map((item) => (
                            <div key={item.label}>
                              <p style={{ fontSize: "0.65rem", color: "#5a7a64", marginBottom: "0.15rem" }}>{item.label}</p>
                              <p style={{ fontSize: "0.82rem", fontWeight: 600, color: "#0f1f14" }}>{item.val}</p>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid rgba(22,101,52,0.08)" }}>
                          <div>
                            <p style={{ fontSize: "0.65rem", color: "#5a7a64" }}>Estimasi Hasil</p>
                            <p style={{ fontSize: "1.15rem", fontWeight: 800, color: "#16a34a" }}>{schedule.estimatedYield} ton</p>
                          </div>
                          <div className="text-right">
                            <p style={{ fontSize: "0.65rem", color: "#5a7a64" }}>Waktu Tersisa</p>
                            <p style={{ fontSize: "1.15rem", fontWeight: 800, color: schedule.daysUntilHarvest <= 7 ? "#dc2626" : "#0f1f14" }}>{schedule.daysUntilHarvest} hari</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </TabsContent>

                <TabsContent value="timeline" className="space-y-5">
                  {timelineMonths.map((monthData) => (
                    <div key={monthData.month}>
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="px-3 py-1 rounded-lg"
                          style={{ background: monthData.color, color: "#fff", fontSize: "0.78rem", fontWeight: 700 }}
                        >
                          {monthData.month}
                        </span>
                        <div className="flex-1 h-px" style={{ background: "rgba(22,101,52,0.1)" }} />
                      </div>
                      <div className="space-y-2 ml-4">
                        {monthData.schedules.map((schedule) => {
                          const statusStyle = getStatusStyle(schedule.status);
                          return (
                            <div key={schedule.id} className="flex items-center gap-3">
                              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: monthData.color }} />
                              <div className="flex-1 p-3 rounded-xl flex items-center justify-between" style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.08)" }}>
                                <div>
                                  <p style={{ fontSize: "0.85rem", fontWeight: 700, color: "#0f1f14" }}>{schedule.fieldName}</p>
                                  <p style={{ fontSize: "0.72rem", color: "#5a7a64" }}>
                                    {new Date(schedule.harvestDate).toLocaleDateString("id-ID", { day: "numeric", month: "long" })} · {schedule.estimatedYield} ton
                                  </p>
                                </div>
                                <span className="px-2 py-0.5 rounded-full" style={{ fontSize: "0.65rem", fontWeight: 700, background: statusStyle.bg, color: statusStyle.color, border: `1px solid ${statusStyle.border}` }}>
                                  {schedule.status}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Sidebar: Calendar + Tips */}
          <div className="space-y-4">
            <div style={cardStyle} className="p-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14", marginBottom: "1rem" }}>Kalender</h3>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-lg border-0"
                style={{ fontSize: "0.8rem" }}
              />
              <div className="mt-4 space-y-2 pt-4" style={{ borderTop: "1px solid rgba(22,101,52,0.08)" }}>
                {[
                  { color: "#dc2626", label: "Panen Mendesak (≤7 hari)" },
                  { color: "#d97706", label: "Panen Segera (≤30 hari)" },
                  { color: "#2563eb", label: "Panen Terjadwal" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                    <span style={{ fontSize: "0.72rem", color: "#5a7a64" }}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={cardStyle} className="p-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14", marginBottom: "0.75rem" }}>Tips Panen</h3>
              <div className="space-y-2.5">
                {[
                  "Panen saat 80-90% bulir menguning",
                  "Pilih cuaca cerah untuk panen",
                  "Kadar air ideal 20-25% saat panen",
                  "Segera lakukan pengeringan setelah panen",
                ].map((tip) => (
                  <div key={tip} className="flex gap-2.5 items-start">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "#16a34a" }} />
                    <p style={{ fontSize: "0.78rem", color: "#5a7a64", lineHeight: 1.45 }}>{tip}</p>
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
