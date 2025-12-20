export default function Projects() {
  return (
    <div>
        <section id="projects" className="bg-gray-100">
            <div>
                <h2 className="mt-28 text-center font-semibold text-2xl md:text-4xl font-merriweathersans pt-4">Projects</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 m-14 p-4">
                <div className=" backdrop-blur-md border rounded-2xl p-4 bg-violet-900 text-white transition transform duration-700 ease-in-out  hover:scale-105 hover:bg-purple-700">
                    <h3 className="font-semibold mb-4 text-l md:text-xl">Car Dealership</h3>
                    <p>A PHP‑based dynamic website for managing car listings and user interactions.</p>
                    <p>PHP · HTML · CSS</p>
                    <div className="flex space-x-4 mt-4 text-black">
                        <button className="hover:text-violet-900">Demo</button>
                        <button className="hover:text-violet-900">Code</button>
                    </div>
                </div>
                <div className=" backdrop-blur-md border rounded-2xl p-4 bg-violet-900 text-white transition transform duration-700 ease-in-out  hover:scale-105 hover:bg-purple-700">
                    <h3 className="font-semibold mb-4 text-l md:text-xl">FitnessMate</h3>
                    <p>A full‑stack gym management platform emphasizing clean REST architecture, scalability, and user‑centered design.</p>
                    <p>Spring Boot · React · MySQL · Figma</p>
                    <div className="flex space-x-4 mt-4 text-black">
                        <button className="hover:text-violet-900">Demo</button>
                        <button className="hover:text-violet-900">Code</button>
                    </div>
                </div>
                
                <div className=" backdrop-blur-md border rounded-2xl p-4 bg-violet-900 text-white transition transform duration-700 ease-in-out  hover:scale-105 hover:bg-purple-700">
                    <h3 className="font-semibold mb-4 text-l md:text-xl">Byte Minds University</h3>
                    <p>Academic web platform developed using SQL and PHP following Scrum methodology.</p>
                    <p>SQL · PHP · Scrum</p>
                    <div className="flex space-x-4 mt-4 text-black">
                        <button className="hover:text-violet-900">Demo</button>
                        <button className="hover:text-violet-900">Code</button>
                    </div>
                </div>
                
                <div className=" backdrop-blur-md border rounded-2xl p-4 bg-violet-900 text-white transition transform duration-700 ease-in-out  hover:scale-105 hover:bg-purple-700">
                    <h3 className="font-semibold mb-4 text-l md:text-xl">Sales & Order Management System</h3>
                    <p>A desktop application built in Progress for sales companies to securely manage their orders.</p>
                    <p>Progress OpenEdge · JasperSoft</p>
                    <div className="flex space-x-4 mt-4 text-black">
                        <button className="hover:text-violet-900">Demo</button>
                        <button className="hover:text-violet-900">Code</button>
                    </div>
                </div>
                
            </div>
        </section>
    </div>
  )
}
