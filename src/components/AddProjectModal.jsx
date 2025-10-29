// import { useState } from "react";
// import { isValidUrl } from "../utils/validators";
// import { motion } from "framer-motion";

// export default function AddProjectModal({ onAdd }) {
//   const [open, setOpen] = useState(false);
//   const [form, setForm] = useState({ title: "", description: "", capture: "", link: "", tech: "", category: "" });

//   const handle = (k,v) => setForm(prev => ({...prev, [k]: v}));

//   const submit = (e) => {
//     e.preventDefault();
//     if (!form.title.trim() || !form.description.trim()) return alert("Titre et description requis");
//     if (form.capture && !isValidUrl(form.capture)) return alert("Capture URL invalide");
//     if (form.link && !isValidUrl(form.link)) return alert("Lien projet invalide");
//     const newProj = {
//       id: Date.now(),
//       title: form.title.trim(),
//       description: form.description.trim(),
//       capture: form.capture.trim() || null,
//       link: form.link.trim() || null,
//       tech: form.tech.split(",").map(t=>t.trim()).filter(Boolean),
//       category: form.category || "Autre",
//       createdAt: new Date().toISOString()
//     };
//     onAdd(newProj);
//     setForm({ title: "", description: "", capture: "", link: "", tech: "", category: "" });
//     setOpen(false);
//   };

//   return (
//     <>
//       <button onClick={() => setOpen(true)} className="bg-primary text-white px-4 py-2 rounded-lg shadow">+ Ajouter un projet</button>

//       {open && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center">
//           <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
//           <motion.form initial={{scale:0.98, opacity:0}} animate={{scale:1, opacity:1}} onSubmit={submit} className="relative z-10 bg-white rounded-xl p-6 w-[680px] shadow-xl">
//             <h3 className="text-xl font-semibold mb-4">Nouveau projet</h3>

//             <input value={form.title} onChange={(e)=>handle("title", e.target.value)} placeholder="Titre" className="w-full p-2 border rounded mb-2" />

//             <textarea value={form.description} onChange={(e)=>handle("description", e.target.value)} placeholder="Description" className="w-full p-2 border rounded mb-2" rows={4} />

//             <input value={form.capture} onChange={(e)=>handle("capture", e.target.value)} placeholder="URL capture (image)" className="w-full p-2 border rounded mb-2" />
//             <input value={form.link} onChange={(e)=>handle("link", e.target.value)} placeholder="Lien projet (GitHub/Streamlit...)" className="w-full p-2 border rounded mb-2" />
//             <input value={form.tech} onChange={(e)=>handle("tech", e.target.value)} placeholder="Technos (séparées par ,)" className="w-full p-2 border rounded mb-2" />
//             <input value={form.category} onChange={(e)=>handle("category", e.target.value)} placeholder="Catégorie (ex: ML, DataViz)" className="w-full p-2 border rounded mb-4" />

//             <div className="flex justify-end gap-3">
//               <button type="button" onClick={()=>setOpen(false)} className="px-4 py-2 border rounded">Annuler</button>
//               <button type="submit" className="px-4 py-2 bg-primary text-white rounded">Enregistrer</button>
//             </div>
//           </motion.form>
//         </div>
//       )}
//     </>
//   );
// }


// AddProjectModal.jsx
import { useState } from "react";

const AddProjectModal = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    github: "",
    demo: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 shadow-xl">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Ajouter un projet</h2>

        <input name="title" onChange={handleChange} placeholder="Titre du projet" className="input" />
        <textarea name="description" onChange={handleChange} placeholder="Description" className="input" />
        <input name="image" onChange={handleChange} placeholder="URL de l’image" className="input" />
        <input name="github" onChange={handleChange} placeholder="Lien GitHub" className="input" />
        <input name="demo" onChange={handleChange} placeholder="Lien démo" className="input" />

        <div className="flex justify-end gap-3 mt-4">
          <button onClick={onClose} className="btn-secondary">Annuler</button>
          <button onClick={handleSubmit} className="btn-primary">Enregistrer</button>
        </div>
      </div>
    </div>
  );
};

// export default AddProjectModal;


// .input {
//   @apply w-full border rounded-lg p-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500;
// }
// .btn-primary {
//   @apply bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700;
// }
// .btn-secondary {
//   @apply bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400;
// }
