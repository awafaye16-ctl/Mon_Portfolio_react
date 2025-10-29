// Topbar.jsx
import { Bell, Settings } from "lucide-react";
import profilePic from "../assets/images/profile.jpg";

const Topbar = ({ title }) => {
  return (
    <header className="flex justify-between items-center p-4 bg-white shadow-md sticky top-0 z-40">
      <h2 className="text-xl font-semibold text-gray-700">{title}</h2>
      <div className="flex items-center gap-4">
        <Bell className="text-gray-500 cursor-pointer hover:text-blue-600" />
        <Settings className="text-gray-500 cursor-pointer hover:text-blue-600" />
        <img
          src={profilePic}
          alt="Awa Ndieme"
          className="w-10 h-10 rounded-full border border-gray-300 object-cover"
        />
      </div>
    </header>
  );
};

export default Topbar;
