

export default function Navbar() {
    return (
        <nav className=" flex justify-between items-center px-8 py-4 bg-gray-900 text-white">
            <h2 className=" text-xl font-bold">DevaPortfolio</h2>

            <div className=" space-x-6">
                <a href="#" className=" hover:text-blue-400">Home</a>
                <a href="#"className=" hover:text-blue-400">About</a>
                <a href="#"className=" hover:text-blue-400">Projects</a>
                <a href="#"className=" hover:text-blue-400">Contacts</a>
            </div>
        </nav>
    )
}

