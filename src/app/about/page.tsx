"use client";
import { motion, easeOut } from "framer-motion";
import Image from "next/image";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

export default function AboutPage() {
  return (
    <main className="bg-white text-gray-900">
      {/* === HERO SECTION === */}
      <section className="relative bg-gradient-to-b from-sky-500 to-sky-700 text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About Our School
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl opacity-90"
          >
            Building bright futures through knowledge, discipline, and creativity.
          </motion.p>
        </div>
      </section>

      {/* === ABOUT SECTION === */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-sky-600 mb-4">
              Welcome to Whitestone Schools
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our mission is to nurture curious, confident, and creative learners in a
              supportive environment. We believe education should ignite curiosity,
              instill moral values, and prepare children for lifelong success.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Through innovative teaching, modern facilities, and passionate educators,
              we help every child shine in their unique potential.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <Image
              src="/images/about-school.jpg"
              alt="Our school"
              width={500}
              height={350}
              className="rounded-2xl shadow-lg object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* === MISSION & VISION === */}
      <section className="bg-black text-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-semibold text-gold mb-4">Our Mission</h3>
            <p className="text-gray-300 leading-relaxed">
              To provide a holistic education that develops not just the mind but also
              character, creativity, and compassion — shaping responsible global citizens.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-3xl font-semibold text-gold mb-4">Our Vision</h3>
            <p className="text-gray-300 leading-relaxed">
              To be a model institution known for academic excellence, innovation, and
              community impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* === PRINCIPAL’S MESSAGE === */}
      <section className="py-20 bg-sky-50">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            className="text-3xl font-bold text-sky-700 mb-6"
          >
            A Message from Our Head Teacher
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            className="text-gray-700 leading-relaxed mb-6"
          >
            “Every child is a star waiting to shine. At Whitestone Schools, we
            embrace each student’s uniqueness and guide them with empathy and excellence.”
          </motion.p>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            className="text-sky-600 font-semibold"
          >
            — Mrs. Amina Bello, Head Teacher
          </motion.p>
        </div>
      </section>

      {/* === CORE VALUES === */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            className="text-3xl font-bold text-sky-700 mb-10"
          >
            Our Core Values
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Excellence", text: "We aim for the highest standards in learning." },
              { title: "Integrity", text: "We teach honesty, fairness, and responsibility." },
              { title: "Creativity", text: "We encourage innovation and imagination." },
            ].map((value, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                initial="hidden"
                whileInView="show"
                transition={{ delay: i * 0.2 }}
                className="bg-sky-100 p-8 rounded-xl shadow-md"
              >
                <h4 className="text-xl font-semibold text-sky-700 mb-3">{value.title}</h4>
                <p className="text-gray-700">{value.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
