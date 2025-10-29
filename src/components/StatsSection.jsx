// import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// export default function StatsSection({ projects }) {
//   const counts = {};
//   projects.forEach(p => p.tech?.forEach(t => counts[t] = (counts[t] || 0) + 1));
//   const data = Object.entries(counts).map(([name, value]) => ({ name, value }));
//   const colors = ["#4F46E5","#06B6D4","#10B981","#F59E0B","#EF4444"];

//   if (!data.length) return null;
//   return (
//     <div className="card mt-6">
//       <h4 className="font-semibold mb-3">Technologies utilisées (répartition)</h4>
//       <div style={{ width: "100%", height: 260 }}>
//         <ResponsiveContainer>
//           <PieChart>
//             <Pie dataKey="value" data={data} outerRadius={80} label>
//               {data.map((entry,i) => <Cell key={i} fill={colors[i % colors.length]} />)}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }

// StatsSection.jsx
const StatsSection = () => {
  const stats = [
    { label: "Projets terminés", value: 14 },
    { label: "Certifications obtenues", value: 8 },
    { label: "Années d’expérience", value: 2 },
    { label: "Technologies maîtrisées", value: 10 },
  ];

  return (
    <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
      {stats.map((s, i) => (
        <div
          key={i}
          className="bg-blue-50 text-center rounded-xl p-6 hover:bg-blue-100 transition"
        >
          <h3 className="text-3xl font-bold text-blue-700">{s.value}</h3>
          <p className="text-gray-500 text-sm">{s.label}</p>
        </div>
      ))}
    </section>
  );
};

export default StatsSection;
