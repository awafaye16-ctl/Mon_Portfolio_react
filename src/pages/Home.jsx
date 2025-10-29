// export default function Home() {
//   return (
//     <section id="home" className="mb-10">
//       <div className="grid lg:grid-cols-2 gap-8 items-center">
//         <div>
//           <h1 className="text-5xl font-extrabold text-primary mb-4">Bonjour, je suis <span className="text-text">Awa Diop</span></h1>
//           <p className="text-lg text-gray-600 mb-6">
//             Étudiante en ingénierie de données basée au Sénégal — je conçois des pipelines, modèles ML et dashboards pour transformer les données en décisions opérationnelles.
//           </p>
//           <div className="flex gap-4">
//             <a href="#projects" className="bg-primary text-white px-6 py-3 rounded-lg">Voir mes projets</a>
//             <a href="/cv-awa.pdf" className="border border-primary text-primary px-6 py-3 rounded-lg">Télécharger CV</a>
//           </div>
//         </div>

//         <div className="flex justify-center">
//           <img src="/assets/awa-portrait.png" alt="Awa portrait" className="w-64 rounded-full shadow-lg"/>
//         </div>
//       </div>
//     </section>
//   );
// }


// Home.jsx
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatsSection from "../components/StatsSection";
import Footer from "../components/Footer";
import profilePic from "../assets/images/profile.jpg";

const Home = () => {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Topbar title="Accueil" />

        {/* Section d’introduction */}
        <section className="p-8 flex flex-col md:flex-row items-center justify-between">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold text-gray-800">
              Salut 👋, je suis <span className="text-blue-600">Awa Ndieme</span>
            </h1>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Étudiante en ingénierie logicielle et passionnée de Data Science.
              Mon objectif est de transformer les données en solutions intelligentes
              et d’améliorer la prise de décision grâce à l’analyse et à l’intelligence artificielle.
            </p>
            <a
              href="/cv-awa.pdf"
              className="inline-block mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
              download
            >
              Télécharger mon CV
            </a>
          </div>

          <img
            src={profilePic}
            alt="Awa Ndieme"
            className="w-64 h-64 object-cover rounded-full border-4 border-blue-500 shadow-lg mt-6 md:mt-0"
          />
        </section>

        {/* Section des statistiques */}
        <section className="p-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Quelques chiffres clés
          </h2>
          <StatsSection />
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default Home;
