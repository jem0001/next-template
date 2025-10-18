import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home - Next.js Auth Template",
  description:
    "Authentication template with login, register, and protected routes",
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-2xl text-center">
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
          Next.js Auth Template
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          A production-ready authentication template with login, register, and
          protected routes
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/login"
            className="w-full rounded-md bg-blue-600 px-8 py-3 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto"
            tabIndex={0}
          >
            Login
          </Link>
          <Link
            href="/register"
            className="w-full rounded-md border border-gray-300 bg-white px-8 py-3 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto"
            tabIndex={0}
          >
            Register
          </Link>
        </div>

        <div className="mt-16 rounded-lg bg-white p-8 shadow-md">
          <h2 className="text-2xl font-bold text-gray-900">Features</h2>
          <ul className="mt-6 space-y-4 text-left">
            <li className="flex items-start">
              <span className="mr-3 text-blue-600">✓</span>
              <span className="text-gray-700">
                <strong>Authentication Flow:</strong> Complete login and
                registration with external API integration
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-blue-600">✓</span>
              <span className="text-gray-700">
                <strong>Protected Routes:</strong> Middleware-based route
                protection for authenticated pages
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-blue-600">✓</span>
              <span className="text-gray-700">
                <strong>State Management:</strong> Context API setup ready for
                global state management
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-blue-600">✓</span>
              <span className="text-gray-700">
                <strong>Zero Dependencies:</strong> Built with native Next.js
                features and React Context API
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-blue-600">✓</span>
              <span className="text-gray-700">
                <strong>Colocated Structure:</strong> Clean file organization
                with private folders
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-blue-600">✓</span>
              <span className="text-gray-700">
                <strong>Full Accessibility:</strong> Keyboard navigation and
                screen reader support
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
