const Home = () => {
  return (
  
      <section id="home" className="px-4 sm:px-6 min-h-screen bg-cover bg-center relative flex flex-col items-center justify-center text-center" style={{ backgroundImage: "url('/white-bg.jpg')" }}>
        <h1 className="mt-24 md:mt-16 font-semibold">Stephano Saleh</h1>
        <p className="mt-6 text-violet-900 text-l md:text-xl">Software Engineer | Computer Science Graduate</p>
        <hr className="m-4"></hr>
        <p className="text-gray-600 font-semibold m-2">Passionate about building clean, scalable web applications using modern technologies.</p>

        <div className="m-8 flex flex-col sm:flex-row gap-4 sm:gap-0 sm:space-x-4">
          <a href="#projects" className="inline-block border rounded-3xl text-white bg-violet-900 px-7 py-3 md:py-3 md:px-7 transition transform duration-700 hover:scale-105">View Projects</a>
          <a href="#contact" className="inline-block border rounded-3xl text-black bg-white px-7 py-3 md:py-3 md:px-7  border-violet-900 transition transform duration-700 hover:scale-105">Contact Me</a>
        </div>
      </section>
    
  )
}

export default Home
