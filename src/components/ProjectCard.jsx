// ProjectCard.jsx
import { Github, Globe } from "lucide-react";

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
      <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{project.title}</h3>
        <p className="text-gray-500 text-sm mt-2">{project.description}</p>
        <div className="flex gap-3 mt-4">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-black">
              <Github />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="text-blue-600 hover:text-blue-800">
              <Globe />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
