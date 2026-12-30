
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="bg-white px-6 md:px-12 lg:px-24 xl:px-40 py-4 flex items-center justify-between relative">

      {/* Logo */}
      <h1 className="text-xl font-bold text-zinc-900">
        PageSage
      </h1>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center bg-zinc-50 border border-zinc-200 rounded-full px-1 py-1 gap-2">

        <a
          href="/"
          className="px-4 py-1.5 rounded-full text-sm transition-colors bg-white border border-zinc-200 font-medium text-zinc-800 hover:text-zinc-600"
        >
          Workspace
        </a>

        <a
          href="/login"
          className="px-4 py-1.5 rounded-full text-sm transition-colors text-zinc-500 hover:text-zinc-400"
        >
          Login
        </a>

      </div>

      {/* Desktop Dark Mode Button */}
      <button
        className="hidden md:flex items-center gap-2.5 bg-linear-to-r from-zinc-950 to-zinc-500 text-zinc-50 hover:text-zinc-200 text-sm font-medium pl-5 pr-2 py-2 rounded-full cursor-pointer border-0"
      >
        Dark Mode

        <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
          <svg
            width="12"
            height="10"
            viewBox="0 0 12 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M.6 4.602h10m-4-4 4 4-4 4"
              stroke="#3f3f47"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {/* Mobile Hamburger */}
      <button
        type="button"
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1"
      >
        <span
          className={`block w-6 h-0.5 bg-zinc-800 transition-transform duration-300 ${
            menuOpen ? "rotate-45 translate-y-2" : ""
          }`}
        />

        <span
          className={`block w-6 h-0.5 bg-zinc-800 transition-opacity duration-300 ${
            menuOpen ? "opacity-0" : ""
          }`}
        />

        <span
          className={`block w-6 h-0.5 bg-zinc-800 transition-transform duration-300 ${
            menuOpen ? "-rotate-45 -translate-y-2" : ""
          }`}
        />
      </button>

      {/* Mobile Menu */}
      <div
        className={`${
          menuOpen ? "flex" : "hidden"
        } absolute top-full left-0 w-full bg-white border-t border-zinc-200 flex-col p-5 gap-1 md:hidden z-50`}
      >

        <a
          href="/"
          onClick={closeMenu}
          className="block px-4 py-2.5 rounded-lg text-sm bg-zinc-50 font-medium text-zinc-800"
        >
          Workspace
        </a>

        <a
          href="/login"
          onClick={closeMenu}
          className="block px-4 py-2.5 rounded-lg text-sm text-zinc-500 hover:bg-zinc-50"
        >
          Login
        </a>

        <button
          onClick={closeMenu}
          className="flex items-center justify-center gap-2.5 bg-linear-to-r from-zinc-950 to-zinc-500 text-zinc-50 text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer border-0 mt-3 w-fit"
        >
          Dark Mode

          <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
            <svg
              width="12"
              height="10"
              viewBox="0 0 12 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M.6 4.602h10m-4-4 4 4-4 4"
                stroke="#3f3f47"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
