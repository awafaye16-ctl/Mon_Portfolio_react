// import { useState, useEffect } from "react";
// import Topbar from "../components/Topbar";
// import AddProjectModal from "../components/AddProjectModal";
// import ProjectCard from "../components/ProjectCard";
// import FilterBar from "../components/FilterBar";
// import StatsSection from "../components/StatsSection";
// import { loadProjects, saveProjects } from "../services/storageService";
// import { initialProjects } from "../data/initialProjects";

// export default function Projects() {
//   const [projects, setProjects] = useState(() => loadProjects() || initialProjects);
//   const [filtered, setFiltered] = useState(projects);

//   useEffect(()=> { saveProjects(projects); setFiltered(projects); }, [projects]);

//   const handleAdd = (p) => setProjects(prev => [p, ...prev]);

//   const handleFilter = (q) => {
//     if (!q) return setFiltered(projects);
//     const norm = q.toLowerCase();
//     setFiltered(projects.filter(p =>
//       (p.title && p.title.toLowerCase().includes(norm)) ||
//       (p.description && p.description.toLowerCase().includes(norm)) ||
//       (p.tech && p.tech.join(",").toLowerCase().includes(norm)) ||
//       (p.category && p.category.toLowerCase().includes(norm))
//     ));
//   };

//   return (
//     <section id="projects">
//       <div className="flex items-center justify-between mb-4">
//         <Topbar onSearch={handleFilter} />
//         <AddProjectModal onAdd={handleAdd} />
//       </div>

//       <FilterBar projects={projects} onFilter={handleFilter} />

//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//         {filtered.length ? filtered.map(p => <ProjectCard key={p.id} project={p} />) : <div className="card">Aucun projet trouvé.</div>}
//       </div>

//       <StatsSection projects={projects} />
//     </section>
//   );
// }


// Projects.jsx
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import FilterBar from "../components/FilterBar";
import ProjectCard from "../components/ProjectCard";
import data from "../data/initialProjects";

const Projects = () => {
  const [selected, setSelected] = useState("Tous");

  // Extraire les catégories uniques
  const categories = ["Tous", ...new Set(data.map((p) => p.category))];

  // Filtrer selon la catégorie choisie
  const filtered = selected === "Tous" ? data : data.filter((p) => p.category === selected);

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Topbar title="Projets réalisés" />

        <section className="p-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Mes projets récents</h2>

          <FilterBar categories={categories} selected={selected} onSelect={setSelected} />

          {/* Liste des projets */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((proj) => (
              <ProjectCard key={proj.id} project={proj} />
            ))}
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default Projects;
