// ---------- Shared UI primitives ----------

export const cx = (...a) => a.filter(Boolean).join(" ");

export function Card({ children, className = "", noPad = false, ...rest }) {
  return (
    <div className={cx("bg-white border border-[#e3e3ea] rounded-xl shadow-[0_1px_2px_rgba(16,24,40,0.05)]", !noPad && "p-5", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-center justify-between border-b border-[#e3e3ea] px-5 py-4">
      <div>
        <h3 className="text-lg font-semibold text-[#131b2e]">{title}</h3>
        {subtitle && <p className="text-sm text-[#6b7280] mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

const badgeStyles = {
  success: "bg-[#dcfce7] text-[#166534]",
  warning: "bg-[#fef9c3] text-[#854d0e]",
  info: "bg-[#dbeafe] text-[#1e40af]",
  neutral: "bg-[#f2f3ff] text-[#00236f]",
  danger: "bg-[#fee2e2] text-[#991b1b]",
  gray: "bg-[#f3f4f6] text-[#374151]",
};
export function Badge({ tone = "neutral", children }) {
  return <span className={cx("inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium", badgeStyles[tone])}>{children}</span>;
}

export function Button({ children, variant = "primary", size = "md", className = "", icon, ...props }) {
  const base = "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
  const sizes = { md: "px-4 py-2.5 text-sm", sm: "px-3 py-1.5 text-xs", lg: "px-5 py-3 text-sm" };
  const variants = {
    primary: "bg-[#1e3a8a] text-white hover:bg-[#16306f]",
    outline: "bg-white border border-[#c5c5d3] text-[#00236f] hover:bg-[#f2f3ff]",
    ghost: "text-[#00236f] hover:bg-[#f2f3ff]",
    danger: "bg-[#dc2626] text-white hover:bg-[#b91c1c]",
  };
  return (
    <button className={cx(base, sizes[size], variants[variant], className)} {...props}>
      {icon}{children}
    </button>
  );
}

export function Input({ icon, className = "", ...props }) {
  return (
    <div className="relative">
      {icon && <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9096a2]">{icon}</span>}
      <input
        className={cx(
          "w-full bg-[#faf8ff] border border-[#c5c5d3] rounded-lg py-2.5 text-sm placeholder:text-[#9096a2] text-[#131b2e] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/30 focus:border-[#1e3a8a]",
          icon ? "pl-10 pr-3" : "px-3.5",
          className
        )}
        {...props}
      />
    </div>
  );
}

export function Select({ className = "", children, ...props }) {
  return (
    <select className={cx("bg-white border border-[#c5c5d3] rounded-lg px-3 py-2.5 text-sm text-[#131b2e] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/30", className)} {...props}>
      {children}
    </select>
  );
}

export function Label({ children }) {
  return <label className="block text-sm font-semibold text-[#131b2e] mb-1.5 tracking-wide">{children}</label>;
}

export function StatCard({ label, value, icon, tone = "neutral", sub }) {
  const bg = { neutral: "bg-[#f2f3ff]", green: "bg-[#dcfce7]", yellow: "bg-[#fef9c3]", blue: "bg-[#dce1ff]" }[tone];
  const fg = { neutral: "text-[#00236f]", green: "text-[#166534]", yellow: "text-[#854d0e]", blue: "text-[#1e3a8a]" }[tone];
  return (
    <Card className="flex-1 min-w-[160px]">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-[#444651] tracking-wide">{label}</span>
        <span className={cx("w-8 h-8 rounded-full flex items-center justify-center shrink-0", bg, fg)}>{icon}</span>
      </div>
      <div className="text-3xl font-bold text-[#131b2e] tracking-tight mt-2">{value}</div>
      {sub && <div className="text-xs text-[#6b7280] mt-1">{sub}</div>}
    </Card>
  );
}

export function Table({ columns, children }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[#f6f6fb] border-b border-[#e3e3ea]">
            {columns.map((c) => (
              <th key={c} className="text-left font-semibold text-[#6b7280] text-xs uppercase tracking-wide px-4 py-3 whitespace-nowrap">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#eeeef4]">{children}</tbody>
      </table>
    </div>
  );
}

export function Avatar({ initials, tone = "blue" }) {
  const bg = { blue: "bg-[#d0e1fb] text-[#1e3a8a]", red: "bg-[#ffdad6] text-[#93000a]", purple: "bg-[#e9def9] text-[#6b21a8]" }[tone];
  return <span className={cx("w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0", bg)}>{initials}</span>;
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#131b2e] tracking-tight">{title}</h1>
        {subtitle && <p className="text-[#444651] mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
