// const KEY = "awa_portfolio_projects_v1";

// export const loadProjects = () => {
//   try {
//     const raw = localStorage.getItem(KEY);
//     return raw ? JSON.parse(raw) : null;
//   } catch (e) {
//     console.error("loadProjects error", e);
//     return null;
//   }
// };

// export const saveProjects = (projects) => {
//   try {
//     localStorage.setItem(KEY, JSON.stringify(projects));
//   } catch (e) {
//     console.error("saveProjects error", e);
//   }
// };


// src/services/storageService.js

// 🔹 Enregistre un tableau de projets dans le stockage local
export const saveProjects = (projects) => {
  localStorage.setItem("projects", JSON.stringify(projects));
};

// 🔹 Récupère les projets enregistrés localement
export const getProjects = () => {
  const data = localStorage.getItem("projects");
  return data ? JSON.parse(data) : [];
};

// 🔹 Supprime tous les projets (utile pour réinitialiser)
export const clearProjects = () => {
  localStorage.removeItem("projects");
};
