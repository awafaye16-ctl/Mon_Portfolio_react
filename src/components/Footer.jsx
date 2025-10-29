// export default function Footer() {
//   return (
//     <footer className="mt-10 text-sm text-gray-500">
//       <div>© {new Date().getFullYear()} Awa Diop — Data Scientist (en formation)</div>
//       <div className="mt-2">Built with React • Tailwind • Framer Motion</div>
//     </footer>
//   );
// }




// Footer.jsx
import { Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-12">
      <p className="text-sm mb-3">© 2025 Awa Ndieme — Data Scientist</p>
      <div className="flex justify-center gap-4">
        <a href="https://github.com/awafaye16-ctl" target="_blank" rel="noreferrer">
          <Github className="hover:text-white" />
        </a>
        <a href="https://linkedin.com/in/awa-ndieme" target="_blank" rel="noreferrer">
          <Linkedin className="hover:text-white" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
