import { type LucideIcon } from "lucide-react";
import { type ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  iconColor?: string;
  action?: ReactNode;
}

export function PageHeader({ title, subtitle, icon: Icon, iconColor = "#16a34a", action }: PageHeaderProps) {
  return (
    <div
      className="px-8 py-6 flex items-center justify-between"
      style={{
        background: "linear-gradient(135deg, #0d2b1a 0%, #134e21 60%, #0f3d1c 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #4ade80 0%, transparent 70%)" }} />
      </div>
      <div className="relative flex items-center gap-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.25)" }}
        >
          <Icon className="w-5 h-5" style={{ color: "#4ade80" }} />
        </div>
        <div>
          <h1 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.03em" }}>{title}</h1>
          <p style={{ color: "rgba(209,250,229,0.6)", fontSize: "0.82rem" }}>{subtitle}</p>
        </div>
      </div>
      {action && <div className="relative">{action}</div>}
    </div>
  );
}
