import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { MapPin, Droplets, Thermometer, Wind, Eye, Plus, Search } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { PageHeader } from "./PageHeader";

export default function FieldMonitoring() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const fields = [
    { id: "L001", name: "Sawah Utara A", area: 2.5, location: "Desa Sukamaju, Kec. Cianjur", variety: "IR64", plantDate: "2026-02-15", status: "Perawatan", moisture: 75, temperature: 28, ph: 6.5, nutrients: { n: 85, p: 78, k: 82 }, lastWatering: "2 jam lalu", nextFertilizer: "3 hari lagi" },
    { id: "L002", name: "Sawah Selatan B", area: 3.0, location: "Desa Mekar, Kec. Cianjur", variety: "Ciherang", plantDate: "2026-03-20", status: "Perawatan", moisture: 68, temperature: 30, ph: 6.8, nutrients: { n: 72, p: 65, k: 70 }, lastWatering: "5 jam lalu", nextFertilizer: "1 hari lagi" },
    { id: "L003", name: "Sawah Timur C", area: 1.8, location: "Desa Sejahtera, Kec. Bandung", variety: "Pandan Wangi", plantDate: "2026-01-05", status: "Panen Siap", moisture: 82, temperature: 27, ph: 7.0, nutrients: { n: 90, p: 88, k: 92 }, lastWatering: "1 jam lalu", nextFertilizer: "-" },
    { id: "L004", name: "Sawah Barat D", area: 2.2, location: "Desa Mandiri, Kec. Cianjur", variety: "IR64", plantDate: "2026-04-10", status: "Baru Tanam", moisture: 80, temperature: 29, ph: 6.3, nutrients: { n: 95, p: 92, k: 88 }, lastWatering: "30 menit lalu", nextFertilizer: "7 hari lagi" },
  ];

  const filteredFields = fields.filter((field) => {
    const matchesSearch = field.name.toLowerCase().includes(searchTerm.toLowerCase()) || field.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || field.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Panen Siap": return { bg: "#f0fdf4", color: "#16a34a", border: "rgba(22,163,74,0.2)" };
      case "Perawatan": return { bg: "#fffbeb", color: "#d97706", border: "rgba(217,119,6,0.2)" };
      case "Baru Tanam": return { bg: "#eff6ff", color: "#2563eb", border: "rgba(37,99,235,0.2)" };
      default: return { bg: "#f8fafc", color: "#64748b", border: "rgba(100,116,139,0.2)" };
    }
  };

  const getMoistureColor = (moisture: number) => {
    if (moisture >= 70 && moisture <= 85) return "#16a34a";
    if (moisture >= 60) return "#d97706";
    return "#dc2626";
  };

  const cardStyle = {
    background: "#ffffff",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(22,101,52,0.06)",
    border: "1px solid rgba(22,101,52,0.08)",
    borderRadius: "1rem",
  };

  return (
    <div style={{ fontFamily: "var(--font-family)" }}>
      <PageHeader
        title="Monitoring Lahan"
        subtitle="Pantau kondisi semua lahan padi Anda secara real-time"
        icon={MapPin}
        action={
          <Dialog>
            <DialogTrigger asChild>
              <button
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all"
                style={{ background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.3)", color: "#4ade80", fontSize: "0.85rem", fontWeight: 600 }}
              >
                <Plus className="w-4 h-4" />
                Tambah Lahan
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Tambah Lahan Baru</DialogTitle>
                <DialogDescription>Masukkan informasi lahan padi yang akan dikelola</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div><Label htmlFor="fieldName">Nama Lahan</Label><Input id="fieldName" placeholder="Contoh: Sawah Utara A" /></div>
                <div><Label htmlFor="area">Luas Lahan (hektar)</Label><Input id="area" type="number" step="0.1" placeholder="2.5" /></div>
                <div><Label htmlFor="location">Lokasi</Label><Input id="location" placeholder="Desa, Kecamatan" /></div>
                <div>
                  <Label htmlFor="variety">Varietas Padi</Label>
                  <Select>
                    <SelectTrigger id="variety"><SelectValue placeholder="Pilih varietas" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ir64">IR64</SelectItem>
                      <SelectItem value="ciherang">Ciherang</SelectItem>
                      <SelectItem value="pandan">Pandan Wangi</SelectItem>
                      <SelectItem value="inpari">Inpari 32</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div><Label htmlFor="plantDate">Tanggal Tanam</Label><Input id="plantDate" type="date" /></div>
                <Button className="w-full" style={{ background: "linear-gradient(135deg, #166534, #16a34a)", color: "#fff", border: "none" }}>Simpan Lahan</Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="p-8 space-y-6">
        {/* Filter Row */}
        <div className="flex flex-col md:flex-row gap-3 p-4 rounded-2xl" style={cardStyle}>
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#5a7a64" }} />
            <Input placeholder="Cari lahan berdasarkan nama atau ID..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-9" style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.1)" }} />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="md:w-48" style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.1)" }}><SelectValue placeholder="Filter status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="Panen Siap">Panen Siap</SelectItem>
              <SelectItem value="Perawatan">Perawatan</SelectItem>
              <SelectItem value="Baru Tanam">Baru Tanam</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Field Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredFields.map((field) => {
            const statusStyle = getStatusStyle(field.status);
            const nutrientsData = [
              { name: "N", value: field.nutrients.n, fill: "#16a34a" },
              { name: "P", value: field.nutrients.p, fill: "#0ea5e9" },
              { name: "K", value: field.nutrients.k, fill: "#f59e0b" },
            ];

            return (
              <div key={field.id} style={cardStyle} className="overflow-hidden">
                {/* Card top accent */}
                <div className="h-1" style={{ background: statusStyle.color === "#16a34a" ? "linear-gradient(90deg, #16a34a, #4ade80)" : statusStyle.color === "#d97706" ? "linear-gradient(90deg, #d97706, #fbbf24)" : "linear-gradient(90deg, #2563eb, #60a5fa)" }} />

                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14" }}>{field.name}</h3>
                        <span className="px-2 py-0.5 rounded-full" style={{ fontSize: "0.65rem", fontWeight: 700, background: statusStyle.bg, color: statusStyle.color, border: `1px solid ${statusStyle.border}` }}>
                          {field.status}
                        </span>
                      </div>
                      <p style={{ fontSize: "0.72rem", color: "#5a7a64" }}>{field.id} · {field.area} ha</p>
                    </div>
                  </div>

                  <Tabs defaultValue="overview">
                    <TabsList className="grid w-full grid-cols-2 mb-4" style={{ background: "#f0f7f2" }}>
                      <TabsTrigger value="overview" style={{ fontSize: "0.8rem" }}>Overview</TabsTrigger>
                      <TabsTrigger value="nutrients" style={{ fontSize: "0.8rem" }}>Nutrisi NPK</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5" style={{ color: "#5a7a64" }} />
                          <span style={{ fontSize: "0.78rem", color: "#5a7a64" }}>{field.location}</span>
                        </div>
                        <div style={{ fontSize: "0.78rem" }}>
                          <span style={{ color: "#5a7a64" }}>Varietas: </span>
                          <span style={{ fontWeight: 600, color: "#0f1f14" }}>{field.variety}</span>
                          <span style={{ color: "#5a7a64" }}> · Tanam: </span>
                          <span style={{ fontWeight: 600, color: "#0f1f14" }}>
                            {new Date(field.plantDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                          </span>
                        </div>
                      </div>

                      {/* Sensor Metrics */}
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { label: "Kelembaban", value: `${field.moisture}%`, icon: Droplets, color: getMoistureColor(field.moisture) },
                          { label: "Suhu", value: `${field.temperature}°C`, icon: Thermometer, color: "#f59e0b" },
                          { label: "pH Tanah", value: field.ph, icon: Wind, color: "#6366f1" },
                        ].map((metric) => {
                          const Icon = metric.icon;
                          return (
                            <div key={metric.label} className="rounded-xl p-3 text-center" style={{ background: "#f8faf8" }}>
                              <div className="w-7 h-7 rounded-lg mx-auto mb-2 flex items-center justify-center" style={{ background: `${metric.color}15` }}>
                                <Icon className="w-3.5 h-3.5" style={{ color: metric.color }} />
                              </div>
                              <p style={{ fontSize: "1rem", fontWeight: 800, color: "#0f1f14" }}>{metric.value}</p>
                              <p style={{ fontSize: "0.62rem", color: "#5a7a64", fontWeight: 500 }}>{metric.label}</p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-3" style={{ borderTop: "1px solid rgba(22,101,52,0.08)" }}>
                        <div>
                          <p style={{ fontSize: "0.65rem", color: "#5a7a64", marginBottom: "0.15rem" }}>Penyiraman terakhir</p>
                          <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "#0f1f14" }}>{field.lastWatering}</p>
                        </div>
                        <div>
                          <p style={{ fontSize: "0.65rem", color: "#5a7a64", marginBottom: "0.15rem" }}>Pemupukan berikutnya</p>
                          <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "#0f1f14" }}>{field.nextFertilizer}</p>
                        </div>
                      </div>

                      <button
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all"
                        style={{ background: "#f0fdf4", color: "#16a34a", border: "1px solid rgba(22,163,74,0.2)", fontSize: "0.82rem", fontWeight: 600 }}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Lihat Detail Lengkap
                      </button>
                    </TabsContent>

                    <TabsContent value="nutrients">
                      <div className="h-52">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={nutrientsData} barSize={36}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,101,52,0.07)" vertical={false} />
                            <XAxis dataKey="name" tick={{ fontSize: 12, fontWeight: 600, fill: "#5a7a64" }} axisLine={false} tickLine={false} />
                            <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#5a7a64" }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", fontSize: "12px" }} cursor={{ fill: "rgba(22,101,52,0.04)" }} />
                            {nutrientsData.map((entry) => (
                              <Bar key={entry.name} dataKey="value" fill={entry.fill} radius={[6, 6, 0, 0]} />
                            ))}
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                      <p style={{ fontSize: "0.72rem", color: "#5a7a64", marginTop: "0.5rem", textAlign: "center" }}>Tingkat nutrisi tanah (% dari optimal)</p>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            );
          })}
        </div>

        {filteredFields.length === 0 && (
          <div className="rounded-2xl p-12 text-center" style={cardStyle}>
            <MapPin className="w-10 h-10 mx-auto mb-3" style={{ color: "rgba(22,101,52,0.2)" }} />
            <p style={{ color: "#5a7a64" }}>Tidak ada lahan yang ditemukan</p>
          </div>
        )}
      </div>
    </div>
  );
}
