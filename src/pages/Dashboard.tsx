import React from 'react';
import { useData } from '../context/DataContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { FileText, PlayCircle, BarChart2, ShieldCheck, TrendingUp } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function Dashboard() {
  const { standards, executions, evaluations, controls, improvements, getStats } = useData();
  const stats = getStats();

  const cards = [
    { title: 'Total Standar', value: stats.total, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Pelaksanaan', value: stats.executed, icon: PlayCircle, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Evaluasi', value: stats.evaluated, icon: BarChart2, color: 'text-yellow-600', bg: 'bg-yellow-100' },
    { title: 'Audit (AMI)', value: stats.controlled, icon: ShieldCheck, color: 'text-purple-600', bg: 'bg-purple-100' },
    { title: 'Peningkatan', value: stats.improved, icon: TrendingUp, color: 'text-red-600', bg: 'bg-red-100' },
  ];

  // Prepare Data for Charts
  const executionData = [
    { name: 'Selesai', value: Object.values(executions).filter(e => e.status === 'Selesai').length },
    { name: 'Sedang', value: Object.values(executions).filter(e => e.status === 'Sedang Dilaksanakan').length },
    { name: 'Belum', value: standards.length - Object.keys(executions).length },
  ];

  const auditData = [
    { name: 'KTS Mayor', value: Object.values(controls).filter(c => c.findingType === 'KTS Mayor').length },
    { name: 'KTS Minor', value: Object.values(controls).filter(c => c.findingType === 'KTS Minor').length },
    { name: 'Observasi', value: Object.values(controls).filter(c => c.findingType === 'Observasi').length },
    { name: 'Sesuai', value: Object.values(controls).filter(c => c.findingType === 'Sesuai').length },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Dashboard SPMI</h1>
        <p className="text-slate-500 mt-1">Sistem Penjaminan Mutu Internal - Politeknik Negeri Malang</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {cards.map((card) => (
          <div key={card.title} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4 transition-transform hover:-translate-y-1">
            <div className={`p-3 rounded-full ${card.bg}`}>
              <card.icon className={`w-6 h-6 ${card.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{card.title}</p>
              <p className="text-2xl font-bold text-slate-800">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Execution Status */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold mb-4 text-slate-700">Status Pelaksanaan Standar</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={executionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {executionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <ChartTooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Audit Findings */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold mb-4 text-slate-700">Temuan Audit Mutu Internal (AMI)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={auditData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} allowDecimals={false} />
                <ChartTooltip cursor={{fill: '#f1f5f9'}} />
                <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
