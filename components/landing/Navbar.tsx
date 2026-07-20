import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white shadow-md">
            A
          </div>

          <div>
            <h1 className="text-lg font-bold text-slate-900">
              AttendanceCalc
            </h1>

            <p className="text-xs text-slate-500">
              Smart Attendance Management
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="#features"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-600"
          >
            Features
          </Link>

          <Link
            href="#about"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-600"
          >
            About
          </Link>

          <Link
            href="#contact"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-600"
          >
            Contact
          </Link>
        </nav>

        {/* Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost">
            Login
          </Button>

          <Button>
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="outline"
          size="icon"
          className="md:hidden"
        >
          ☰
        </Button>
      </div>
    </header>
  );
}