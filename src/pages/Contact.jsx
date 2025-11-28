export default function Contact() {
  return (
    <section className="py-20 px-6 text-center">
      <h2 className="text-4xl font-bold mb-6 text-[#00C2FF]">Contact Us</h2>
      <form className="max-w-xl mx-auto bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-xl shadow-lg">
        <input type="text" placeholder="Your Name" className="w-full p-3 mb-4 rounded bg-gray-800 text-white" />
        <input type="email" placeholder="Your Email" className="w-full p-3 mb-4 rounded bg-gray-800 text-white" />
        <textarea placeholder="Your Message" rows="4" className="w-full p-3 mb-4 rounded bg-gray-800 text-white"></textarea>
        <button className="bg-gradient-to-r from-[#00C2FF] to-[#0056FF] w-full py-3 rounded-xl text-white font-semibold hover:opacity-90 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
