export default function Services() {
  const services = [
    { title: "Website Development", desc: "Modern, fast, and SEO-friendly websites." },
    { title: "Digital Promotions", desc: "Boost your brand visibility online." },
    { title: "SEO & Social Media", desc: "Grow your audience and reach more clients." }
  ];

  return (
    <section className="py-20 px-8 bg-[#1f2937] text-center">
      <h2 className="text-4xl font-bold mb-10 text-[#00C2FF]">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((service, i) => (
          <div key={i} className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-lg p-6 hover:scale-105 transition">
            <h4 className="text-2xl font-bold mb-3 text-[#00C2FF]">{service.title}</h4>
            <p className="text-gray-300">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
