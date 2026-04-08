export default function Projects(){
    const projectData = [
        {
            title : "Todo App",
            desc : 'A task manager with localStorage support'
        },

        {
            title: "counter app",
            desc : 'simple counter with increment / decrement'
        },
        {
            title : 'form validation',
            desc : 'Dynamic form with validation'
        },

    ];

    return (
        <section className=" py-16 px-6 bg-gray-100">
            <h2 className=" text-3xl font-bold text-center mb-10">My Projects</h2>

            <div className=" grid md:grid-cols-3 gap-6">
                {projectData.map((project, index)=>(
                    <div key={index} className=" bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <h3 className=" text-xl font-semibold mb-2">{project.title}</h3>
                        <p className=" text-gray-600 mb-4">{project.desc}</p>

                        <button className=" bg-blue-500 px-4 py-2 text-white rounded-2xl hover:bg-blue-600 cursor-pointer">View</button>
                    </div>
                ))}
            </div>
        </section>
    )
}