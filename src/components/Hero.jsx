

export default function Hero(){
    return (
        <section className=" h-screen flex flex-col justify-center items-center bg-gray-300 text-center">
            <h1 className=" text-4xl md:text-6xl font-bold mb-4">
                Hi, I'm Dev
            </h1>

            <p className=" text-lg text-gray-600 mb-6">
                Frontend Developer | React | JavaScript
            </p>

            <button className="px-6 py-2  bg-blue-500 text-white rounded-2xl hover:bg-blue-600">
                View Projects
            </button>
        </section>
    )
}