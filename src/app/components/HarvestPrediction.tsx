import { useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { TrendingUp, Calendar, Sprout, CloudRain, Info } from "lucide-react";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { PageHeader } from "./PageHeader";

export default function HarvestPrediction() {
  const [variety, setVariety] = useState("ir64");
  const [area, setArea] = useState("2.5");
  const [plantDate, setPlantDate] = useState("2026-02-15");

  const riceVarieties = {
    ir64: { name: "IR64", growthDays: 120, avgYield: 5.0 },
    ciherang: { name: "Ciherang", growthDays: 116, avgYield: 5.2 },
    pandan: { name: "Pandan Wangi", growthDays: 145, avgYield: 4.8 },
    inpari: { name: "Inpari 32", growthDays: 115, avgYield: 5.5 },
  };

  const calculatePrediction = () => {
    const varietyData = riceVarieties[variety as keyof typeof riceVarieties];
    const areaNum = parseFloat(area);
    const plantDateObj = new Date(plantDate);
    const harvestDate = new Date(plantDateObj);
    harvestDate.setDate(harvestDate.getDate() + varietyData.growthDays);
    const minYield = areaNum * varietyData.avgYield * 0.85;
    const maxYield = areaNum * varietyData.avgYield * 1.15;
    const avgYield = areaNum * varietyData.avgYield;
    return {
      harvestDate,
      minYield: minYield.toFixed(2),
      maxYield: maxYield.toFixed(2),
      avgYield: avgYield.toFixed(2),
      growthDays: varietyData.growthDays,
      daysRemaining: Math.max(0, Math.ceil((harvestDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))),
    };
  };

  const prediction = calculatePrediction();

  const growthData = [
    { stage: "Persemaian", day: 0, growth: 5, yield: 0 },
    { stage: "Vegetatif", day: 20, growth: 25, yield: 0 },
    { stage: "Anakan", day: 40, growth: 50, yield: 10 },
    { stage: "Primordial", day: 60, growth: 70, yield: 30 },
    { stage: "Berbunga", day: 80, growth: 85, yield: 60 },
    { stage: "Pengisian", day: 100, growth: 95, yield: 85 },
    { stage: "Pematangan", day: prediction.growthDays, growth: 100, yield: 100 },
  ];

  const varietyComparison = Object.entries(riceVarieties).map(([, data]) => ({
    name: data.name,
    hasil: data.avgYield,
    durasi: data.growthDays,
  }));

  const historicalData = [
    { bulan: "Jan 25", prediksi: 4.5, aktual: 4.7 },
    { bulan: "Apr 25", prediksi: 5.0, aktual: 4.8 },
    { bulan: "Jul 25", prediksi: 5.2, aktual: 5.3 },
    { bulan: "Okt 25", prediksi: 4.8, aktual: 4.9 },
    { bulan: "Jan 26", prediksi: 5.1, aktual: 5.0 },
    { bulan: "Apr 26", prediksi: 5.3, aktual: undefined },
  ];

  const cardStyle = {
    background: "#ffffff",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(22,101,52,0.06)",
    border: "1px solid rgba(22,101,52,0.08)",
    borderRadius: "1rem",
  };

  const factors = [
    { icon: CloudRain, label: "Curah Hujan", desc: "Optimal: 1500-2000 mm/tahun", value: 75, color: "#0ea5e9" },
    { icon: Sprout, label: "Kualitas Tanah", desc: "pH optimal: 5.5-7.0", value: 85, color: "#16a34a" },
    { icon: Calendar, label: "Musim Tanam", desc: "Kesesuaian dengan musim", value: 90, color: "#7c3aed" },
    { icon: TrendingUp, label: "Perawatan", desc: "Kualitas pemeliharaan", value: 80, color: "#f59e0b" },
  ];

  return (
    <div style={{ fontFamily: "var(--font-family)" }}>
      <PageHeader
        title="Prediksi Panen"
        subtitle="Perkirakan hasil panen berdasarkan data lahan dan kondisi"
        icon={TrendingUp}
      />

      <div className="p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Input Form */}
          <div className="space-y-4">
            <div style={cardStyle} className="p-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14", marginBottom: "1rem" }}>Parameter Prediksi</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="variety" style={{ fontSize: "0.8rem", color: "#5a7a64", fontWeight: 600 }}>Varietas Padi</Label>
                  <Select value={variety} onValueChange={setVariety}>
                    <SelectTrigger id="variety" style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.12)", marginTop: "0.4rem" }}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ir64">IR64</SelectItem>
                      <SelectItem value="ciherang">Ciherang</SelectItem>
                      <SelectItem value="pandan">Pandan Wangi</SelectItem>
                      <SelectItem value="inpari">Inpari 32</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="area" style={{ fontSize: "0.8rem", color: "#5a7a64", fontWeight: 600 }}>Luas Lahan (hektar)</Label>
                  <Input id="area" type="number" step="0.1" value={area} onChange={(e) => setArea(e.target.value)} style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.12)", marginTop: "0.4rem" }} />
                </div>
                <div>
                  <Label htmlFor="plantDate" style={{ fontSize: "0.8rem", color: "#5a7a64", fontWeight: 600 }}>Tanggal Tanam</Label>
                  <Input id="plantDate" type="date" value={plantDate} onChange={(e) => setPlantDate(e.target.value)} style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.12)", marginTop: "0.4rem" }} />
                </div>
                <button
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl"
                  style={{ background: "linear-gradient(135deg, #166534, #16a34a)", color: "#fff", fontSize: "0.85rem", fontWeight: 700, boxShadow: "0 4px 12px rgba(22,101,52,0.25)" }}
                >
                  <TrendingUp className="w-4 h-4" />
                  Hitung Ulang Prediksi
                </button>
              </div>

              <div className="mt-5 pt-5 space-y-2" style={{ borderTop: "1px solid rgba(22,101,52,0.08)" }}>
                <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "#0f1f14", marginBottom: "0.5rem" }}>Info Varietas</p>
                {[
                  { label: "Nama", val: riceVarieties[variety as keyof typeof riceVarieties].name },
                  { label: "Masa Tanam", val: `${riceVarieties[variety as keyof typeof riceVarieties].growthDays} hari` },
                  { label: "Rata-rata Hasil", val: `${riceVarieties[variety as keyof typeof riceVarieties].avgYield} ton/ha` },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center py-1.5 px-3 rounded-lg" style={{ background: "#f8faf8" }}>
                    <span style={{ fontSize: "0.75rem", color: "#5a7a64" }}>{item.label}</span>
                    <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "#0f1f14" }}>{item.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl flex gap-3" style={{ background: "#eff6ff", border: "1px solid rgba(37,99,235,0.15)" }}>
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#2563eb" }} />
              <div>
                <p style={{ fontSize: "0.78rem", fontWeight: 700, color: "#1e40af", marginBottom: "0.25rem" }}>Catatan</p>
                <p style={{ fontSize: "0.72rem", color: "#3b82f6", lineHeight: 1.5 }}>
                  Prediksi ini berdasarkan data historis dan kondisi ideal. Hasil aktual dapat bervariasi tergantung cuaca, perawatan, dan faktor lingkungan lainnya.
                </p>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-2 space-y-5">
            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Calendar, label: "Estimasi Panen", value: prediction.harvestDate.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }), sub: `${prediction.daysRemaining} hari lagi`, color: "#2563eb", bg: "#eff6ff" },
                { icon: TrendingUp, label: "Prediksi Hasil", value: `${prediction.avgYield} ton`, sub: `${prediction.minYield} - ${prediction.maxYield} ton`, color: "#16a34a", bg: "#f0fdf4" },
                { icon: Sprout, label: "Masa Tanam", value: `${prediction.growthDays} hari`, sub: "Total durasi", color: "#7c3aed", bg: "#f5f3ff" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="p-4 rounded-2xl" style={{ background: item.bg, border: `1px solid ${item.color}22` }}>
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="w-4 h-4" style={{ color: item.color }} />
                      <p style={{ fontSize: "0.7rem", color: item.color, fontWeight: 600 }}>{item.label}</p>
                    </div>
                    <p style={{ fontSize: "1.1rem", fontWeight: 800, color: "#0f1f14", lineHeight: 1.2 }}>{item.value}</p>
                    <p style={{ fontSize: "0.68rem", color: "#5a7a64", marginTop: "0.25rem" }}>{item.sub}</p>
                  </div>
                );
              })}
            </div>

            {/* Charts */}
            <div style={cardStyle} className="p-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14", marginBottom: "1rem" }}>Analisis Prediksi</h3>
              <Tabs defaultValue="growth">
                <TabsList className="grid w-full grid-cols-3 mb-5" style={{ background: "#f0f7f2" }}>
                  <TabsTrigger value="growth" style={{ fontSize: "0.78rem" }}>Pertumbuhan</TabsTrigger>
                  <TabsTrigger value="comparison" style={{ fontSize: "0.78rem" }}>Perbandingan</TabsTrigger>
                  <TabsTrigger value="historical" style={{ fontSize: "0.78rem" }}>Historis</TabsTrigger>
                </TabsList>

                <TabsContent value="growth">
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={growthData}>
                        <defs>
                          <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#16a34a" stopOpacity={0.15} />
                            <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="yieldGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.15} />
                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,101,52,0.07)" vertical={false} />
                        <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#5a7a64" }} axisLine={false} tickLine={false} label={{ value: "Hari", position: "insideBottom", offset: -2, fontSize: 11, fill: "#5a7a64" }} />
                        <YAxis tick={{ fontSize: 11, fill: "#5a7a64" }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", fontSize: "12px" }} />
                        <Legend wrapperStyle={{ fontSize: "12px" }} />
                        <Area type="monotone" dataKey="growth" name="Pertumbuhan Tanaman" stroke="#16a34a" fill="url(#growthGrad)" strokeWidth={2} />
                        <Area type="monotone" dataKey="yield" name="Pengisian Bulir" stroke="#0ea5e9" fill="url(#yieldGrad)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {growthData.slice(0, 6).map((stage) => (
                      <div key={stage.stage} className="p-2.5 rounded-lg text-center" style={{ background: "#f8faf8" }}>
                        <p style={{ fontSize: "0.72rem", fontWeight: 700, color: "#0f1f14" }}>{stage.stage}</p>
                        <p style={{ fontSize: "0.65rem", color: "#5a7a64" }}>Hari {stage.day}</p>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="comparison">
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={varietyComparison}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,101,52,0.07)" vertical={false} />
                        <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#5a7a64" }} axisLine={false} tickLine={false} />
                        <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#5a7a64" }} axisLine={false} tickLine={false} />
                        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#5a7a64" }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", fontSize: "12px" }} />
                        <Legend wrapperStyle={{ fontSize: "12px" }} />
                        <Line yAxisId="left" type="monotone" dataKey="hasil" name="Hasil (ton/ha)" stroke="#16a34a" strokeWidth={2.5} dot={{ r: 4, fill: "#16a34a", stroke: "#fff", strokeWidth: 2 }} />
                        <Line yAxisId="right" type="monotone" dataKey="durasi" name="Durasi (hari)" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4, fill: "#f59e0b", stroke: "#fff", strokeWidth: 2 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </TabsContent>

                <TabsContent value="historical">
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={historicalData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,101,52,0.07)" vertical={false} />
                        <XAxis dataKey="bulan" tick={{ fontSize: 11, fill: "#5a7a64" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: "#5a7a64" }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", fontSize: "12px" }} />
                        <Legend wrapperStyle={{ fontSize: "12px" }} />
                        <Line type="monotone" dataKey="prediksi" name="Prediksi" stroke="#2563eb" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3, fill: "#2563eb", stroke: "#fff", strokeWidth: 2 }} />
                        <Line type="monotone" dataKey="aktual" name="Hasil Aktual" stroke="#16a34a" strokeWidth={2.5} dot={{ r: 4, fill: "#16a34a", stroke: "#fff", strokeWidth: 2 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 p-4 rounded-xl flex gap-3" style={{ background: "#eff6ff", border: "1px solid rgba(37,99,235,0.15)" }}>
                    <Info className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#2563eb" }} />
                    <div>
                      <p style={{ fontSize: "0.78rem", fontWeight: 700, color: "#1e40af" }}>Akurasi Prediksi</p>
                      <p style={{ fontSize: "0.72rem", color: "#3b82f6", marginTop: "0.15rem" }}>Model prediksi kami memiliki tingkat akurasi 92% berdasarkan data historis 6 bulan terakhir.</p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Factors */}
            <div style={cardStyle} className="p-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14", marginBottom: "1rem" }}>Faktor yang Mempengaruhi</h3>
              <div className="grid grid-cols-2 gap-3">
                {factors.map((factor) => {
                  const Icon = factor.icon;
                  return (
                    <div key={factor.label} className="p-4 rounded-xl" style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.08)" }}>
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${factor.color}15` }}>
                          <Icon className="w-3.5 h-3.5" style={{ color: factor.color }} />
                        </div>
                        <h4 style={{ fontSize: "0.82rem", fontWeight: 700, color: "#0f1f14" }}>{factor.label}</h4>
                      </div>
                      <p style={{ fontSize: "0.68rem", color: "#5a7a64", marginBottom: "0.6rem" }}>{factor.desc}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(22,101,52,0.1)" }}>
                          <div className="h-full rounded-full" style={{ width: `${factor.value}%`, background: factor.color }} />
                        </div>
                        <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#0f1f14", minWidth: "2.5rem", textAlign: "right" }}>{factor.value}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
