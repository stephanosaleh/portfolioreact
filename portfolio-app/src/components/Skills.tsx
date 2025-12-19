export default function Skills() {
  return (
    <div>
      <h2 className="mt-12 text-center font-semibold text-2xl md:text-4xl font-merriweathersans">Skills</h2>
      <div className="grid grid-rows-3 m-6">
        <div className="m-4">
            <div className="flex items-center gap-4 mb-4">
                <span className="flex items-center gap-2">
                    <span className="w-10 h-[2px] bg-violet-900 rounded-full"></span>
                    <span className="w-2 h-2 bg-violet-900 rounded-full"></span>
                </span>
                <h3 className="font-semibold text-xl md:text-2xl">Languages & Frameworks</h3>
            </div>
            <p>Java, Spring Boot, React, JavaScript, PHP, Laravel</p>
        </div>
        <div className="m-4">
            <div className="flex items-center gap-4 mb-4">
                <span className="flex items-center gap-2">
                    <span className="w-10 h-[2px] bg-violet-900 rounded-full"></span>
                    <span className="w-2 h-2 bg-violet-900 rounded-full"></span>
                </span>
                <h3 className="font-semibold text-xl md:text-2xl">Architecture & Tools</h3>
            </div>
            <p>MVC, REST APIs, Databases, Figma, Android Studio</p>
        </div>
        <div className="m-4">
            <div className="flex items-center gap-4 mb-4">
                <span className="flex items-center gap-2">
                    <span className="w-10 h-[2px] bg-violet-900 rounded-full"></span>
                    <span className="w-2 h-2 bg-violet-900 rounded-full"></span>
                </span>
                <h3 className="font-semibold text-xl md:text-2xl">Soft Skills</h3>
            </div>
            <p>Teamwork, Leadership, Communication, Critical Thinking</p>
        </div>
      </div>
    </div>
  )
}
