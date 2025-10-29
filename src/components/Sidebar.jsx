// Sidebar.jsx
import { Home, FolderKanban, Award, Database, Mail } from "lucide-react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="bg-gray-900 text-white w-64 min-h-screen flex flex-col justify-between shadow-2xl fixed">
      {/* Logo */}
      <div className="p-6 text-center border-b border-gray-700">
        <h1 className="text-2xl font-bold text-blue-400">Awa Ndieme</h1>
        <p className="text-sm text-gray-400 mt-1">Data Scientist Portfolio</p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col mt-8 space-y-2 px-6">
        <NavLink to="/" className="nav-item"><Home /> Accueil</NavLink>
        <NavLink to="/projects" className="nav-item"><FolderKanban /> Projets</NavLink>
        <NavLink to="/certifications" className="nav-item"><Award /> Certifications</NavLink>
        <NavLink to="/data-projects" className="nav-item"><Database /> Data Science</NavLink>
        <NavLink to="/contact" className="nav-item"><Mail /> Contact</NavLink>
      </nav>

      {/* Footer Sidebar */}
      <div className="p-6 border-t border-gray-700 text-center text-gray-500 text-sm">
        © 2025 Awa Ndieme
      </div>
    </aside>
  );
};

export default Sidebar;
