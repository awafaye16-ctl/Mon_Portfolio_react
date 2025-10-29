// import Sidebar from "./components/Sidebar";
// import Home from "./pages/Home";
// import Projects from "./pages/Projects";
// import Certifications from "./pages/Certifications";
// import DataProjects from "./pages/DataProjects";
// import Contact from "./pages/Contact";
// import Footer from "./components/Footer";

// export default function App() {
//   return (
//     <div className="flex min-h-screen">
//       <Sidebar />
//       <main className="flex-1 p-10 overflow-y-auto">
//         <div className="max-w-7xl mx-auto">
//           <Home />
//           <hr className="my-8" />
//           <Projects />
//           <hr className="my-8" />
//           <Certifications />
//           <hr className="my-8" />
//           <DataProjects />
//           <hr className="my-8" />
//           <Contact />
//           <Footer />
//         </div>
//       </main>
//     </div>
//   );
// }


// src/App.jsx

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Footer from "./components/Footer";

// 🔹 Import des pages principales
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import DataProjects from "./pages/DataProjects";
import Certifications from "./pages/Certifications";
import Contact from "./pages/Contact";

// 🔹 Feuille de style globale
import "./index.css";

function App() {
  return (
    // Router gère la navigation entre les pages
    <Router>
      <div className="flex min-h-screen bg-gray-50">
        {/* Barre latérale (présente sur toutes les pages) */}
        <Sidebar />

        {/* Contenu principal */}
        <div className="flex-1 flex flex-col">
          {/* Barre du haut */}
          <Topbar />

          {/* Zone centrale où les pages s’affichent */}
          <main className="flex-1 p-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/data-projects" element={<DataProjects />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>

          {/* Pied de page */}
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
