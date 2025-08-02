import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
        aria-label="Global"
      >
        {/* Left: Logo (optional) */}
        <div className="flex lg:flex-1">
          <Link to="/" className="-m-1.5 p-1.5 text-black font-bold text-xl">
            {/* You can use an image or icon here */}
            MyBlog
          </Link>
        </div>

        {/* Center: Navigation Links */}
        <div className="hidden lg:flex lg:gap-x-12">
          <Link to="/home" className="text-md font-semibold leading-6 text-blabk hover:text-gray-500">
            Home
          </Link>
          <Link to="/about" className="text-md font-semibold leading-6 text-black hover:text-gray-500">
            About
          </Link>
          <Link to="/blog" className="text-md font-semibold leading-6 text-black hover:text-gray-500">
            Blog
          </Link>
        </div>

        {/* Right: Auth Buttons */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end gap-x-4">
          <Link to="/login">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition">
              Login
            </button>
          </Link>
          <Link to="/register">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition">
              Register
            </button>
          </Link>
        </div>
      </nav>
    </header>
  );
}
