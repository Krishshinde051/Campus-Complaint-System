// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-4 mt-8">
      <div className=" mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
        {/* Left Side */}
        <p className="text-sm">&copy; {new Date().getFullYear()} Complaint Portal. All rights reserved.</p>

        {/* Right Side */}
        <div className="flex gap-4 text-sm">
          <a href="/home" className="hover:underline">
            Home
          </a>
          <a href="/submit" className="hover:underline">
            Submit Complaint
          </a>
          <a href="/login" className="hover:underline">
            Login
          </a>
          <a href="/register" className="hover:underline">
            Register
          </a>
        </div>
      </div>
    </footer>
  );
}
