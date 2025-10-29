// import { certifications } from "../data/certifications";

// export default function Certifications() {
//   return (
//     <section id="certifications" className="mt-8">
//       <h2 className="text-2xl font-semibold mb-4">Certifications</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {certifications.map(c => (
//           <div key={c.id} className="card flex items-center gap-4">
//             <div className="w-14 h-14 rounded bg-gray-100 flex items-center justify-center text-sm">
//               {c.provider[0]}
//             </div>
//             <div>
//               <div className="font-medium">{c.title}</div>
//               <div className="text-sm text-gray-500">{c.provider} • {c.date}</div>
//               <a href={c.link} target="_blank" rel="noreferrer" className="text-primary text-sm mt-1 inline-block">Voir le certificat</a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


// Certifications.jsx
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import certifications from "../data/certifications";

const Certifications = () => {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Topbar title="Certifications" />

        <section className="p-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">
            Mes certifications en Data Science & IA
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition"
              >
                <img
                  src={cert.logo}
                  alt={cert.name}
                  className="w-16 h-16 mb-3 object-contain"
                />
                <h3 className="text-lg font-semibold text-gray-800">{cert.name}</h3>
                <p className="text-gray-500 text-sm">{cert.platform}</p>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="block mt-3 text-blue-600 hover:underline"
                >
                  Voir sur Coursera
                </a>
              </div>
            ))}
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default Certifications;
