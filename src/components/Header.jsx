import { FiChevronLeft } from 'react-icons/fi';
import Avatar from '../assets/avatar.jpg'; // or inline svg

export default function Header() {
  return (
    <div className="flex items-center justify-between p-4 bg-pink-50 rounded-t-xl">
      {/* Left Section - Back Button */}
      <div className="flex items-center gap-2">
        <button className="p-2 rounded bg-transparent flex items-center gap-1 text-gray-700 hover:text-black">
          <FiChevronLeft />
          Back
        </button>
      </div>

      {/* Center Section - Dashboard */}
      <h1 className="text-lg font-semibold absolute left-1/2 transform -translate-x-1/2">
        Dashboard
      </h1>

      {/* Right Section - Avatar */}
      <img src={Avatar} alt="avatar" className="w-8 h-8 rounded-full" />
    </div>
  );
}
