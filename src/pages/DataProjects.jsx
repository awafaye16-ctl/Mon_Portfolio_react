// export default function DataProjects() {
//   return (
//     <section id="data-projects" className="mt-8">
//       <h2 className="text-2xl font-semibold mb-4">Applications & Dashboards</h2>
//       <p className="text-gray-600 mb-4">Exemples de dashboards Streamlit / Power BI / Dash que j'ai déployés ou analysés.</p>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="card">
//           <h3 className="font-semibold">Dashboard : Analyse des ventes</h3>
//           <p className="text-sm text-gray-600 mt-2">Streamlit app — exploration interactive et KPIs commerciaux.</p>
//           <a href="https://awa-sales.streamlit.app" target="_blank" rel="noreferrer" className="text-primary mt-3 inline-block">Voir la démo</a>
//         </div>

//         <div className="card">
//           <h3 className="font-semibold">Visualisation géospatiale</h3>
//           <p className="text-sm text-gray-600 mt-2">Carte interactive des transactions par région — Leaflet/Plotly.</p>
//           <a href="https://awa-geo.streamlit.app" target="_blank" rel="noreferrer" className="text-primary mt-3 inline-block">Voir la démo</a>
//         </div>
//       </div>
//     </section>
//   );
// }


// DataProjects.jsx
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/initialProjects";

const DataProjects = () => {
  const dataProjects = projects.filter((p) => p.category === "Data Science");

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Topbar title="Projets Data Science" />

        <section className="p-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Mes projets d’analyse de données
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dataProjects.map((proj) => (
              <ProjectCard key={proj.id} project={proj} />
            ))}
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default DataProjects;
