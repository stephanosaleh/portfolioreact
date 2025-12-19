const About = () => {
  return (
    <section id="about" className="min-h-screen">
        <h1 className="mt-28 text-center font-semibold text-2xl md:text-4xl font-merriweathersans">About Me</h1>
        
        <div className="grid md:grid-cols-3 gap-4 m-8">

          {/* First Big Box */}
          <div className="text-justify md:col-span-2 border border-gray-200 bg-white/70 backdrop-blur rounded-2xl p-6 m-8 text-xl transition transform duration-700 ease-in-out  hover:scale-105 ">
            <p>
              I’m a software engineer with a strong academic background and hands‑on experience building
              enterprise and full‑stack applications. I enjoy designing clean architectures, solving
              real‑world problems, and writing code that is maintainable, scalable, and purposeful.
            </p>
            <br></br>
            <p>
              I’m also passionate about design and UI/UX, exploring how thoughtful interfaces and user-centered experiences can make technology more intuitive and enjoyable.
              I enjoy translating complex functionality into clean, visually appealing designs that are easy to navigate and enhance overall usability.
            </p>
          </div>

          {/* Second big box containing the little boxes */}
          <div className="">

            {/* First Small Box */}
            <div className="border border-violet-900 bg-white/70 backdrop-blur rounded-2xl p-6 m-8 transition transform hover:scale-105 hover:bg-violet-900 hover:text-white">
              <p>Focus</p>
              <p className="font-semibold">Frontend & Full‑Stack Development</p>
            </div>

            {/* Second Small Box */}
           <div className="border border-violet-900 bg-white/70 backdrop-blur rounded-2xl p-6 m-8 transition transform hover:scale-105 hover:bg-violet-900 hover:text-white">
              <p>Approach</p>
              <p className="font-semibold">Clean Architecture & Problem Solving</p>
            </div>

            {/* Third Small Box */}
            <div className="border border-violet-900 bg-white/70 backdrop-blur rounded-2xl p-6 m-8 transition transform hover:scale-105 hover:bg-violet-900 hover:text-white">
              <p>Mindset</p>
              <p className="font-semibold">Continuous Learning & Collaboration</p>
            </div>

          </div>


        </div>


    </section>
  )
}

export default About
