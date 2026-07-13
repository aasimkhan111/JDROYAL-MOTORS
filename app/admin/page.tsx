import { Car, Users, Eye, ArrowUpRight, TrendingUp } from "lucide-react";

const stats = [
  { name: "Total Cars", value: "124", change: "+12%", icon: Car, color: "text-blue-500", bg: "bg-blue-500/10" },
  { name: "Cars Sold", value: "48", change: "+8%", icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10" },
  { name: "Total Leads", value: "850", change: "+24%", icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
  { name: "Page Views", value: "12.5k", change: "+18%", icon: Eye, color: "text-orange-500", bg: "bg-orange-500/10" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
        <p className="text-slate-400">Welcome back! Here's what's happening with your dealership today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl ${stat.bg}`}>
                  <Icon className={stat.color} size={24} />
                </div>
                <div className="flex items-center gap-1 text-green-400 text-sm font-medium bg-green-400/10 px-2 py-1 rounded-full">
                  <ArrowUpRight size={16} /> {stat.change}
                </div>
              </div>
              <div>
                <h3 className="text-slate-400 text-sm font-medium mb-1">{stat.name}</h3>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md h-[400px]">
          <h3 className="text-lg font-bold text-white mb-4">Revenue Analytics</h3>
          <div className="w-full h-[80%] flex items-center justify-center border-2 border-dashed border-white/10 rounded-2xl bg-white/5">
            <span className="text-slate-500">Chart will be rendered here</span>
          </div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md h-[400px] overflow-hidden">
          <h3 className="text-lg font-bold text-white mb-4">Recent Leads</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex items-center justify-between pb-4 border-b border-white/10 last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 font-bold">
                    C{i}
                  </div>
                  <div>
                    <div className="font-medium text-white">Customer {i}</div>
                    <div className="text-xs text-slate-400">Interested in BMW 3 Series</div>
                  </div>
                </div>
                <div className="text-xs text-primary font-medium bg-primary/20 px-2 py-1 rounded-md">New</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
