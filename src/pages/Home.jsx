import { motion } from "framer-motion";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center pt-28 pb-20 px-6">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-extrabold leading-tight"
      >
        Grow Your Business Online with <span className="text-[#00C2FF]">Promify</span>
      </motion.h2>
      <p className="text-lg md:text-xl text-gray-300 mt-4 max-w-2xl">
        We build stunning websites, run smart promotions, and grow your brand online.
      </p>
      <div className="mt-8 flex gap-4">
        <Button className="bg-gradient-to-r from-[#00C2FF] to-[#0056FF] px-6 py-3 rounded-xl text-white font-semibold shadow-lg hover:scale-105 transition">
          Start Your Project
        </Button>
        <Button variant="outline" className="border border-[#00C2FF] px-6 py-3 rounded-xl text-[#00C2FF] font-semibold hover:bg-[#00C2FF] hover:text-white transition">
          Portfolio
        </Button>
      </div>
    </section>
  );
}
