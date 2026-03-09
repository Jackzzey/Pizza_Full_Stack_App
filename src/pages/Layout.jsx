import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";

const Layout = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="bg-gray-800 dark:bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo / Home */}
            <Link to="/" className="text-xl font-bold">
              MyUniApp
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              <Link to="/degrees/all" className="hover:text-gray-300 dark:hover:text-gray-400">
                All Degrees
              </Link>
              <Link to="/degree/create" className="hover:text-gray-300 dark:hover:text-gray-400">
                Create Degree
              </Link>
              <Link to="/cohorts/all" className="hover:text-gray-300 dark:hover:text-gray-400">
                All Cohorts
              </Link>
              <Link to="/cohort/create" className="hover:text-gray-300 dark:hover:text-gray-400">
                Create Cohort
              </Link>
              <Link to="/modules/all" className="hover:text-gray-300 dark:hover:text-gray-400">
                All Modules
              </Link>
              <Link to="/module/create" className="hover:text-gray-300 dark:hover:text-gray-400">
                Create Module
              </Link>
              <Link to="/student/create" className="hover:text-gray-300 dark:hover:text-gray-400">
                Create Student
              </Link>
              <Link to="/student/set-grade" className="hover:text-gray-300 dark:hover:text-gray-400">
                Set students grade
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
            >
              ☰
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <nav className="md:hidden bg-gray-700 dark:bg-gray-800 p-2">
              <Link
                to="/degrees/all"
                className="block py-2 px-4 hover:bg-gray-600 dark:hover:bg-gray-700"
                onClick={() => setIsOpen(false)}
              >
                All Degrees
              </Link>
              <Link
                to="/degree/create"
                className="block py-2 px-4 hover:bg-gray-600 dark:hover:bg-gray-700"
                onClick={() => setIsOpen(false)}
              >
                Create Degree
              </Link>
              <Link
                to="/cohorts/all"
                className="block py-2 px-4 hover:bg-gray-600 dark:hover:bg-gray-700"
                onClick={() => setIsOpen(false)}
              >
                All Cohorts
              </Link>
              <Link
                to="/cohort/create"
                className="block py-2 px-4 hover:bg-gray-600 dark:hover:bg-gray-700"
                onClick={() => setIsOpen(false)}
              >
                Create Cohort
              </Link>
              <Link
                to="/modules/all"
                className="block py-2 px-4 hover:bg-gray-600 dark:hover:bg-gray-700"
                onClick={() => setIsOpen(false)}
              >
                All Modules
              </Link>
              <Link
                to="/module/create"
                className="block py-2 px-4 hover:bg-gray-600 dark:hover:bg-gray-700"
                onClick={() => setIsOpen(false)}
              >
                Create Module
              </Link>
              <Link
                to="/student/create"
                className="block py-2 px-4 hover:bg-gray-600 dark:hover:bg-gray-700"
                onClick={() => setIsOpen(false)}
              >
                Create Student
              </Link>
              <Link
                to="/student/set-grade"
                className="block py-2 px-4 hover:bg-gray-600 dark:hover:bg-gray-700"
                onClick={() => setIsOpen(false)}
              >
                Set Students Grade
              </Link>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-screen bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white py-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 dark:bg-gray-900 text-white text-center py-4">
        &copy; {new Date().getFullYear()} MyUniApp.
      </footer>
    </>
  );
};

export default Layout;
