import { FaEnvelope, FaPhoneAlt, FaLinkedinIn } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="min-h-screen bg-gray-100">
        <div className="">
            <h1 className="mt-28 py-10 text-center font-semibold text-2xl md:text-4xl font-merriweathersans">Let's Connect</h1>
            <p className="m-16 text-xl md:text-xl text-center">I’m currently open to internships and junior software engineering opportunities.
            <br></br>Feel free to reach out.</p>
        </div>

        <div className="grid grid-rows-3 max-w-md mx-auto px-4 space-y-4">
        
        <a href="mailto:stephanosaleh2002@gmail.com" className=" flex items-center gap-3 border rounded-xl p-4 hover:text-white hover:bg-purple-700 hover:scale-105 transition duration-200">
          <FaEnvelope className="text-violet-900 text-l md:text-xl"></FaEnvelope>
          <span className="">stephanosaleh2002@gmail.com</span>
        </a>
        
        <a href="tel:+96176505554" className=" flex items-center gap-3 border rounded-xl p-4 hover:text-white hover:bg-purple-700 hover:scale-105 transition duration-200">
          <FaPhoneAlt className="text-violet-900 text-l md:text-xl"></FaPhoneAlt>
          <span className="">+961 76 505 554</span>
        </a>

        <a href="https://linkedin.com" className=" flex items-center gap-3 border rounded-xl p-4 hover:text-white hover:bg-purple-700 hover:scale-105 transition duration-200">
          <FaLinkedinIn className="text-violet-900 text-l md:text-xl"></FaLinkedinIn>
          <span className="">LinkedIn</span>
        </a>

      </div>
    </section>
  )
}

export default Contact
