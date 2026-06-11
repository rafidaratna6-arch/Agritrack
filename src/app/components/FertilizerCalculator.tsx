import { useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Droplet, Calculator, Info, CheckCircle2, AlertCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { PageHeader } from "./PageHeader";

export default function FertilizerCalculator() {
  const [area, setArea] = useState("2.5");
  const [soilType, setSoilType] = useState("alluvial");
  const [growthStage, setGrowthStage] = useState("vegetative");
  const [targetYield, setTargetYield] = useState("5.0");

  const fertilizerRecommendations = {
    vegetative: { name: "Fase Vegetatif (0-40 hari)", urea: 100, sp36: 50, kcl: 50, notes: "Fokus pada pertumbuhan daun dan batang" },
    reproductive: { name: "Fase Reproduktif (40-80 hari)", urea: 75, sp36: 75, kcl: 75, notes: "Mendukung pembentukan malai dan bunga" },
    ripening: { name: "Fase Pematangan (80-120 hari)", urea: 50, sp36: 25, kcl: 50, notes: "Pengisian dan pematangan bulir" },
  };

  const calculateFertilizer = () => {
    const areaNum = parseFloat(area);
    const recommendation = fertilizerRecommendations[growthStage as keyof typeof fertilizerRecommendations];
    const soilFactors: { [key: string]: number } = { alluvial: 1.0, latosol: 1.2, andosol: 0.9, regosol: 1.1 };
    const factor = soilFactors[soilType] || 1.0;
    return {
      urea: (recommendation.urea * areaNum * factor).toFixed(1),
      sp36: (recommendation.sp36 * areaNum * factor).toFixed(1),
      kcl: (recommendation.kcl * areaNum * factor).toFixed(1),
      total: ((recommendation.urea + recommendation.sp36 + recommendation.kcl) * areaNum * factor).toFixed(1),
      recommendation,
    };
  };

  const result = calculateFertilizer();

  const chartData = [
    { pupuk: "Urea", jumlah: parseFloat(result.urea), fill: "#2563eb" },
    { pupuk: "SP-36", jumlah: parseFloat(result.sp36), fill: "#16a34a" },
    { pupuk: "KCl", jumlah: parseFloat(result.kcl), fill: "#f59e0b" },
  ];

  const scheduleData = [
    { week: "Minggu 1", stage: "Dasar", urea: 30, sp36: 100, kcl: 30, timing: "7 hari sebelum tanam" },
    { week: "Minggu 3", stage: "Susulan I", urea: 35, sp36: 0, kcl: 30, timing: "15-20 HST" },
    { week: "Minggu 6", stage: "Susulan II", urea: 35, sp36: 0, kcl: 40, timing: "35-40 HST" },
  ];

  const organicOptions = [
    { name: "Kompos", amount: (parseFloat(area) * 2000).toFixed(0), unit: "kg", benefits: ["Memperbaiki struktur tanah", "Meningkatkan mikroba tanah", "Sumber unsur hara lambat"], color: "#16a34a" },
    { name: "Pupuk Kandang", amount: (parseFloat(area) * 1500).toFixed(0), unit: "kg", benefits: ["Kaya akan nitrogen", "Meningkatkan kesuburan tanah", "Memperbaiki aerasi tanah"], color: "#d97706" },
    { name: "Pupuk Hijau", amount: (parseFloat(area) * 1000).toFixed(0), unit: "kg", benefits: ["Nitrogen dari legum", "Menekan gulma", "Menambah bahan organik"], color: "#2563eb" },
  ];

  const cardStyle = {
    background: "#ffffff",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(22,101,52,0.06)",
    border: "1px solid rgba(22,101,52,0.08)",
    borderRadius: "1rem",
  };

  const resultCards = [
    { label: "Urea", value: result.urea, color: "#2563eb", bg: "#eff6ff", icon: Droplet },
    { label: "SP-36", value: result.sp36, color: "#16a34a", bg: "#f0fdf4", icon: Droplet },
    { label: "KCl", value: result.kcl, color: "#d97706", bg: "#fffbeb", icon: Droplet },
    { label: "Total", value: result.total, color: "#7c3aed", bg: "#f5f3ff", icon: Calculator },
  ];

  return (
    <div style={{ fontFamily: "var(--font-family)" }}>
      <PageHeader
        title="Kalkulator Pupuk"
        subtitle="Hitung kebutuhan pupuk optimal untuk lahan padi Anda"
        icon={Calculator}
      />

      <div className="p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Input Form */}
          <div className="space-y-4">
            <div style={cardStyle} className="p-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14", marginBottom: "1rem" }}>Parameter Perhitungan</h3>
              <div className="space-y-4">
                {[
                  { id: "area", label: "Luas Lahan (hektar)", type: "number", step: "0.1", value: area, onChange: (v: string) => setArea(v) },
                  { id: "targetYield", label: "Target Hasil (ton/ha)", type: "number", step: "0.1", value: targetYield, onChange: (v: string) => setTargetYield(v) },
                ].map((field) => (
                  <div key={field.id}>
                    <Label htmlFor={field.id} style={{ fontSize: "0.8rem", color: "#5a7a64", fontWeight: 600 }}>{field.label}</Label>
                    <Input id={field.id} type={field.type} step={field.step} value={field.value} onChange={(e) => field.onChange(e.target.value)} style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.12)", marginTop: "0.4rem" }} />
                  </div>
                ))}

                <div>
                  <Label htmlFor="soilType" style={{ fontSize: "0.8rem", color: "#5a7a64", fontWeight: 600 }}>Jenis Tanah</Label>
                  <Select value={soilType} onValueChange={setSoilType}>
                    <SelectTrigger id="soilType" style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.12)", marginTop: "0.4rem" }}><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="alluvial">Alluvial</SelectItem>
                      <SelectItem value="latosol">Latosol</SelectItem>
                      <SelectItem value="andosol">Andosol</SelectItem>
                      <SelectItem value="regosol">Regosol</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="growthStage" style={{ fontSize: "0.8rem", color: "#5a7a64", fontWeight: 600 }}>Tahap Pertumbuhan</Label>
                  <Select value={growthStage} onValueChange={setGrowthStage}>
                    <SelectTrigger id="growthStage" style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.12)", marginTop: "0.4rem" }}><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vegetative">Vegetatif (0-40 hari)</SelectItem>
                      <SelectItem value="reproductive">Reproduktif (40-80 hari)</SelectItem>
                      <SelectItem value="ripening">Pematangan (80-120 hari)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <button
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl"
                  style={{ background: "linear-gradient(135deg, #166534, #16a34a)", color: "#fff", fontSize: "0.85rem", fontWeight: 700, boxShadow: "0 4px 12px rgba(22,101,52,0.25)" }}
                >
                  <Calculator className="w-4 h-4" />
                  Hitung Kebutuhan
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl flex gap-3" style={{ background: "#fffbeb", border: "1px solid rgba(217,119,6,0.2)" }}>
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#d97706" }} />
              <div>
                <p style={{ fontSize: "0.78rem", fontWeight: 700, color: "#92400e", marginBottom: "0.2rem" }}>Catatan Penting</p>
                <p style={{ fontSize: "0.72rem", color: "#d97706", lineHeight: 1.5 }}>Rekomendasi ini bersifat umum. Sesuaikan dengan hasil uji tanah dan kondisi lahan Anda.</p>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-2 space-y-5">
            {/* Result Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {resultCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="p-4 rounded-2xl text-center" style={{ background: card.bg, border: `1px solid ${card.color}22` }}>
                    <div className="w-8 h-8 rounded-xl mx-auto mb-2 flex items-center justify-center" style={{ background: `${card.color}20` }}>
                      <Icon className="w-4 h-4" style={{ color: card.color }} />
                    </div>
                    <p style={{ fontSize: "0.68rem", color: "#5a7a64", fontWeight: 600, marginBottom: "0.2rem" }}>{card.label}</p>
                    <p style={{ fontSize: "1.5rem", fontWeight: 800, color: card.color, letterSpacing: "-0.04em", lineHeight: 1 }}>{card.value}</p>
                    <p style={{ fontSize: "0.65rem", color: "#5a7a64" }}>kg</p>
                  </div>
                );
              })}
            </div>

            {/* Detail Tabs */}
            <div style={cardStyle} className="p-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14", marginBottom: "1rem" }}>Detail Rekomendasi</h3>
              <Tabs defaultValue="chart">
                <TabsList className="grid w-full grid-cols-3 mb-5" style={{ background: "#f0f7f2" }}>
                  <TabsTrigger value="chart" style={{ fontSize: "0.78rem" }}>Grafik</TabsTrigger>
                  <TabsTrigger value="schedule" style={{ fontSize: "0.78rem" }}>Jadwal</TabsTrigger>
                  <TabsTrigger value="organic" style={{ fontSize: "0.78rem" }}>Organik</TabsTrigger>
                </TabsList>

                <TabsContent value="chart">
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} barSize={48}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,101,52,0.07)" vertical={false} />
                        <XAxis dataKey="pupuk" tick={{ fontSize: 12, fontWeight: 600, fill: "#5a7a64" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: "#5a7a64" }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)", fontSize: "12px" }} cursor={{ fill: "rgba(22,101,52,0.04)" }} />
                        <Bar dataKey="jumlah" name="Jumlah (kg)" radius={[8, 8, 0, 0]}>
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 p-4 rounded-xl flex gap-3" style={{ background: "#f0fdf4", border: "1px solid rgba(22,163,74,0.15)" }}>
                    <Info className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#16a34a" }} />
                    <div>
                      <p style={{ fontSize: "0.78rem", fontWeight: 700, color: "#14532d" }}>{result.recommendation.name}</p>
                      <p style={{ fontSize: "0.72rem", color: "#16a34a", marginTop: "0.15rem" }}>{result.recommendation.notes}</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="schedule" className="space-y-3">
                  {scheduleData.map((schedule, index) => (
                    <div key={index} className="p-4 rounded-xl" style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.08)" }}>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p style={{ fontSize: "0.88rem", fontWeight: 700, color: "#0f1f14" }}>{schedule.week}</p>
                          <p style={{ fontSize: "0.72rem", color: "#5a7a64" }}>{schedule.stage}</p>
                        </div>
                        <span className="px-2.5 py-1 rounded-full" style={{ background: "#f0fdf4", color: "#16a34a", fontSize: "0.68rem", fontWeight: 700, border: "1px solid rgba(22,163,74,0.2)" }}>
                          {schedule.timing}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { label: "Urea", val: (schedule.urea * parseFloat(area)).toFixed(1), color: "#2563eb" },
                          { label: "SP-36", val: (schedule.sp36 * parseFloat(area)).toFixed(1), color: "#16a34a" },
                          { label: "KCl", val: (schedule.kcl * parseFloat(area)).toFixed(1), color: "#d97706" },
                        ].map((item) => (
                          <div key={item.label} className="text-center p-2 rounded-lg" style={{ background: "#ffffff" }}>
                            <p style={{ fontSize: "0.65rem", color: "#5a7a64" }}>{item.label}</p>
                            <p style={{ fontSize: "1.05rem", fontWeight: 800, color: item.color }}>{item.val}</p>
                            <p style={{ fontSize: "0.6rem", color: "#5a7a64" }}>kg</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="p-4 rounded-xl flex gap-3" style={{ background: "#fff7ed", border: "1px solid rgba(234,88,12,0.15)" }}>
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#ea580c" }} />
                    <div>
                      <p style={{ fontSize: "0.78rem", fontWeight: 700, color: "#9a3412" }}>Tips Pemupukan</p>
                      <ul className="mt-1 space-y-0.5">
                        {["Aplikasikan saat tanah lembab", "Hindari saat hujan deras", "Sebarkan merata di sekitar tanaman"].map((tip) => (
                          <li key={tip} style={{ fontSize: "0.7rem", color: "#ea580c" }}>· {tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="organic" className="space-y-3">
                  {organicOptions.map((option) => (
                    <div key={option.name} className="p-4 rounded-xl" style={{ background: "#f8faf8", border: "1px solid rgba(22,101,52,0.08)" }}>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 style={{ fontSize: "0.88rem", fontWeight: 700, color: "#0f1f14" }}>{option.name}</h4>
                          <p style={{ fontSize: "1.3rem", fontWeight: 800, color: option.color, lineHeight: 1.2 }}>
                            {option.amount} <span style={{ fontSize: "0.8rem" }}>{option.unit}</span>
                          </p>
                        </div>
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${option.color}15` }}>
                          <CheckCircle2 className="w-4 h-4" style={{ color: option.color }} />
                        </div>
                      </div>
                      <div className="space-y-1">
                        {option.benefits.map((benefit) => (
                          <div key={benefit} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: option.color }} />
                            <p style={{ fontSize: "0.72rem", color: "#5a7a64" }}>{benefit}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="p-4 rounded-xl flex gap-3" style={{ background: "#f0fdf4", border: "1px solid rgba(22,163,74,0.15)" }}>
                    <Info className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#16a34a" }} />
                    <p style={{ fontSize: "0.72rem", color: "#16a34a", lineHeight: 1.5 }}>
                      Kombinasikan pupuk organik dengan anorganik untuk hasil optimal dan kesehatan tanah jangka panjang.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Application Guide */}
            <div style={cardStyle} className="p-5">
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f1f14", marginBottom: "1rem" }}>Panduan Aplikasi</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Cara Pemupukan Urea", tips: ["Berikan secara bertahap (3 kali)", "Sebarkan merata di permukaan air", "Waktu terbaik pagi/sore hari"] },
                  { title: "Cara Pemupukan SP-36 & KCl", tips: ["Berikan saat pengolahan tanah", "Campur dengan tanah secara merata", "7-10 hari sebelum tanam"] },
                ].map((guide) => (
                  <div key={guide.title} className="p-4 rounded-xl" style={{ background: "#f8faf8" }}>
                    <p style={{ fontSize: "0.82rem", fontWeight: 700, color: "#0f1f14", marginBottom: "0.6rem" }}>{guide.title}</p>
                    <div className="space-y-1.5">
                      {guide.tips.map((tip) => (
                        <div key={tip} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "#16a34a" }} />
                          <p style={{ fontSize: "0.75rem", color: "#5a7a64" }}>{tip}</p>
                        </div>
                      ))}
                    </div>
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
