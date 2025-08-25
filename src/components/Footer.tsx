export default function Footer() {
  return (
    <footer className="w-full bg-white text-gray-700 shadow-md py-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        <div className="text-lg font-bold text-green-500 mb-4 md:mb-0">
          MJ Solar
        </div>
        <div className="flex space-x-6">
          <a href="/" className="hover:text-green-400">Home</a>
          <a href="/about" className="hover:text-green-400">About</a>
          <a href="/services" className="hover:text-green-400">Services</a>
          <a href="/projects" className="hover:text-green-400">Projects</a>
          <a href="/contact" className="hover:text-green-400">Contact</a>
        </div>
        <div className="mt-4 md:mt-0 text-sm text-gray-400">
          &copy; {new Date().getFullYear()} MJ Solar. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
