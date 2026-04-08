export default function Footer(){
return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        {/* Left */}
        <p className="text-sm">
          © {new Date().getFullYear()} DevPortfolio. All rights reserved.
        </p>

        {/* Right (Social Links) */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-blue-400">GitHub</a>
          <a href="#" className="hover:text-blue-400">LinkedIn</a>
          <a href="#" className="hover:text-blue-400">Twitter</a>
        </div>

      </div>
    </footer>
  );
}
