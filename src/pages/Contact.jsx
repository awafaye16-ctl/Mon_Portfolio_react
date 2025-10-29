// export default function Contact() {
//   return (
//     <section id="contact" className="mt-8">
//       <h2 className="text-2xl font-semibold mb-4">Contact</h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <form className="card">
//           <input className="w-full p-2 border rounded mb-2" placeholder="Votre nom" />
//           <input className="w-full p-2 border rounded mb-2" placeholder="Votre email" />
//           <textarea className="w-full p-2 border rounded mb-2" rows={5} placeholder="Votre message..." />
//           <button className="bg-primary text-white px-4 py-2 rounded">Envoyer</button>
//         </form>

//         <div className="card">
//           <h3 className="font-semibold">Me trouver</h3>
//           <p className="text-gray-600 mt-2">LinkedIn: <a className="text-primary" href="https://linkedin.com/in/awa">awa</a></p>
//           <p className="text-gray-600">GitHub: <a className="text-primary" href="https://github.com/awa">awa</a></p>
//           <p className="text-gray-600 mt-4">Basée au Sénégal • Disponible pour stages & premiers postes en data.</p>
//         </div>
//       </div>
//     </section>
//   );
// }


// Contact.jsx
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Merci ${form.name}, ton message a bien été envoyé !`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Topbar title="Contact" />

        <section className="p-8 max-w-xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">
            Entrons en contact 🤝
          </h2>

          <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-xl p-6">
            <input
              type="text"
              name="name"
              placeholder="Nom complet"
              value={form.name}
              onChange={handleChange}
              className="input"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Adresse e-mail"
              value={form.email}
              onChange={handleChange}
              className="input"
              required
            />
            <textarea
              name="message"
              placeholder="Votre message..."
              value={form.message}
              onChange={handleChange}
              className="input h-32"
              required
            />
            <button type="submit" className="btn-primary w-full">
              Envoyer le message
            </button>
          </form>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default Contact;
