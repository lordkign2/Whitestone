"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BookOpen, Users, Award, Calendar, MapPin } from "lucide-react";
import { useState } from "react";
import Modal from "@/components/Modal";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const features = [
  {
    icon: <BookOpen className="w-8 h-8" />,
    title: "Holistic Learning",
    description: "We nurture the whole child through academics, arts, and character development.",
    details: `
      <p>Our holistic learning approach recognizes that education extends far beyond academic achievement. We foster intellectual growth while simultaneously developing emotional intelligence, creativity, and social skills.</p>
      
      <h4 className="font-bold text-lg my-3">Comprehensive Development:</h4>
      <ul class="list-disc pl-6 mb-4">
        <li>Cognitive development through challenging academics</li>
        <li>Emotional growth through character education</li>
        <li>Creative expression through arts and music programs</li>
        <li>Physical development through sports and activities</li>
        <li>Social skills through collaborative learning experiences</li>
      </ul>
      
      <p>This integrated approach ensures that each child graduates not just as a scholar, but as a well-rounded individual prepared for life's challenges and opportunities.</p>
    `
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Expert Educators",
    description: "Our passionate teachers create engaging, personalized learning experiences.",
    details: `
      <p>Our faculty consists of highly qualified, experienced educators who are passionate about nurturing young minds. Each teacher brings specialized expertise and a commitment to continuous professional development.</p>
      
      <h4 class="font-bold text-lg my-3">Educator Qualifications:</h4>
      <ul class="list-disc pl-6 mb-4">
        <li>All teachers hold advanced degrees in education or subject specialties</li>
        <li>Continuous professional development through workshops and conferences</li>
        <li>Specialized training in child development and learning differences</li>
        <li>Experience with innovative teaching methodologies</li>
      </ul>
      
      <p>Our low student-to-teacher ratios enable personalized attention, allowing teachers to adapt instruction to individual learning styles and needs.</p>
    `
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Proven Excellence",
    description: "Consistently achieving outstanding results in national assessments.",
    details: `
      <p>Our commitment to academic excellence is demonstrated through consistently outstanding performance in national assessments and university placements.</p>
      
      <h4 class="font-bold text-lg my-3">Recent Achievements:</h4>
      <ul class="list-disc pl-6 mb-4">
        <li>98% of students achieve above national average in standardized tests</li>
        <li>100% university placement rate for graduating classes</li>
        <li>Multiple students receive national academic scholarships annually</li>
        <li>Recognition as a Center of Excellence by the Department of Education</li>
      </ul>
      
      <p>These results reflect our dedication to maintaining the highest educational standards while fostering a love of learning in every student.</p>
    `
  },
  {
    icon: <Calendar className="w-8 h-8" />,
    title: "Rich Activities",
    description: "Beyond academics with sports, arts, and extracurricular programs.",
    details: `
      <p>We believe in educating the whole child through a rich array of extracurricular activities that complement academic learning and develop diverse talents.</p>
      
      <h4 class="font-bold text-lg my-3">Activity Categories:</h4>
      <ul class="list-disc pl-6 mb-4">
        <li><strong>Sports:</strong> Football, basketball, swimming, athletics, and tennis</li>
        <li><strong>Arts:</strong> Visual arts, music, drama, and creative writing</li>
        <li><strong>Academic Clubs:</strong> Science club, debate team, and mathematics society</li>
        <li><strong>Community Service:</strong> Local volunteering and environmental initiatives</li>
        <li><strong>Cultural Activities:</strong> Language clubs and international exchange programs</li>
      </ul>
      
      <p>These activities provide opportunities for leadership development, teamwork, and exploration of interests beyond the classroom.</p>
    `
  }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Parent of Year 4 Student",
    content: "The teachers at Whitestone truly care about each child's development. My daughter has blossomed in confidence and academic ability."
  },
  {
    name: "Michael Chen",
    role: "Parent of Year 2 Student",
    content: "The creative approach to learning makes education exciting. My son actually asks to do homework!"
  },
  {
    name: "Emma Rodriguez",
    role: "Year 6 Graduate",
    content: "Whitestone prepared me not just academically, but also gave me the confidence to succeed in secondary school."
  }
];

const events = [
  {
    date: "15 Apr",
    title: "Science Fair",
    description: "Showcasing student projects and experiments"
  },
  {
    date: "22 Apr",
    title: "Parent-Teacher Conferences",
    description: "Meet with your child's teachers to discuss progress"
  },
  {
    date: "30 Apr",
    title: "Sports Day",
    description: "Annual competition with fun activities for all ages"
  }
];

export default function HomePage() {
  const [selectedFeature, setSelectedFeature] = useState<typeof features[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openFeatureModal = (feature: typeof features[0]) => {
    setSelectedFeature(feature);
    setIsModalOpen(true);
  };

  const closeFeatureModal = () => {
    setIsModalOpen(false);
    setSelectedFeature(null);
  };

  return (
    <main className="min-h-screen bg-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-blue-600 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="grid grid-cols-4 gap-8 mt-16">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-2 bg-yellow-400 rounded-full transform rotate-45"></div>
            ))}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            animate="show"
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeInUp}>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Nurturing <span className="text-yellow-400">Young Minds</span> for Tomorrow
              </h1>
              <p className="text-xl mb-8 text-white/90 max-w-2xl">
                Whitestone Schools provide a world-class education where creativity, character, and curiosity flourish.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/contact" 
                  className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-md shadow-lg hover:bg-white transition font-semibold text-center"
                >
                  Schedule a Visit
                </Link>
                <Link 
                  href="/academics" 
                  className="bg-yellow-400/20 backdrop-blur-sm text-white px-8 py-4 rounded-md shadow-lg hover:bg-yellow-400/30 transition font-semibold text-center border border-yellow-400/30"
                >
                  Explore Our Programs
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              variants={fadeInUp}
              className="hidden md:flex justify-center"
            >
              <div className="relative">
                <div className="w-80 h-80 bg-yellow-400/20 rounded-full absolute -top-6 -left-6"></div>
                <div className="w-64 h-64 bg-yellow-400/10 rounded-full absolute -bottom-6 -right-6"></div>
                <div className="relative bg-gray-800 border-2 border-yellow-400 rounded-xl w-80 h-80 flex items-center justify-center text-yellow-400">
                  School Image
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Whitestone?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-700 max-w-3xl mx-auto text-lg">
              We provide an exceptional learning environment that nurtures every child&apos;s potential.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-blue-50 p-8 rounded-xl shadow-brutal border-2 border-yellow-400 hover:-translate-y-2 transition-all duration-300 flex flex-col"
              >
                <div className="text-yellow-400 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-700 flex-grow">{feature.description}</p>
                <button 
                  onClick={() => openFeatureModal(feature)}
                  className="mt-4 text-blue-600 font-medium hover:text-yellow-400 transition self-start"
                >
                  Learn More →
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Learning Approach */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our <span className="text-yellow-400">Learning</span> Philosophy
              </h2>
              <p className="text-gray-800 mb-6 text-lg">
                At Whitestone Schools, we believe education should ignite curiosity, instill confidence, and inspire creativity. Our approach combines academic excellence with character development.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="bg-yellow-400 text-gray-900 rounded-full p-1 mt-1 mr-3">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <span className="text-gray-800">Student-centered learning that adapts to individual needs</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-yellow-400 text-gray-900 rounded-full p-1 mt-1 mr-3">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <span className="text-gray-800">Inquiry-based approach that encourages critical thinking</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-yellow-400 text-gray-900 rounded-full p-1 mt-1 mr-3">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <span className="text-gray-800">Technology integration for 21st-century skills</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-yellow-400 text-gray-900 rounded-full p-1 mt-1 mr-3">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <span className="text-gray-800">Strong emphasis on character and values education</span>
                </li>
              </ul>
              <Link 
                href="/about" 
                className="inline-flex items-center text-yellow-400 font-semibold hover:text-blue-600 transition"
              >
                Learn more about our approach
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="relative">
              <div className="bg-gray-800 border-2 border-yellow-400 rounded-xl w-full h-96 flex items-center justify-center text-yellow-400">
                Learning Approach Image
              </div>
              <div className="absolute -bottom-6 -left-6 bg-yellow-400 text-gray-900 p-6 rounded-xl shadow-lg w-3/4">
                <p className="font-bold text-lg">&quot;Every child is unique and deserves an education that brings out their best.&quot;</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-4">
              What Our <span className="text-yellow-400">Community</span> Says
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-300 max-w-3xl mx-auto text-lg">
              Hear from parents and students about their Whitestone experience.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-gray-800 p-8 rounded-xl border border-yellow-400"
              >
                <div className="text-yellow-400 text-5xl mb-4">&quot;</div>
                <p className="text-gray-300 mb-6">{testimonial.content}</p>
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-yellow-400">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Events and CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Upcoming Events */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-3xl font-bold text-gray-900 mb-8">
                Upcoming <span className="text-blue-600">Events</span>
              </motion.h2>
              
              <div className="space-y-6">
                {events.map((event, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className="flex items-start p-6 bg-blue-50 rounded-xl shadow-brutal border-2 border-yellow-400 hover:shadow-lg transition"
                  >
                    <div className="bg-yellow-400 text-gray-900 rounded-lg p-3 mr-4 min-w-[60px] text-center">
                      <div className="font-bold text-lg">{event.date.split(' ')[0]}</div>
                      <div className="text-sm">{event.date.split(' ')[1]}</div>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 mb-1">{event.title}</h3>
                      <p className="text-gray-700">{event.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div variants={fadeInUp} className="mt-8">
                <Link 
                  href="/news-events" 
                  className="inline-flex items-center text-yellow-400 font-semibold hover:text-blue-600 transition"
                >
                  View all events
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
            
            {/* CTA */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="bg-gradient-to-br from-gray-900 to-blue-600 rounded-2xl p-10 text-white flex flex-col justify-center"
            >
              <h2 className="text-3xl font-bold mb-4">Ready to Begin Your Journey?</h2>
              <p className="text-white/90 mb-8 text-lg">
                Join our community of learners and discover the Whitestone difference. Enroll today for the upcoming term.
              </p>
              <div className="space-y-4">
                <Link 
                  href="/contact" 
                  className="block bg-yellow-400 text-gray-900 text-center px-6 py-4 rounded-md shadow-lg hover:bg-white transition font-semibold"
                >
                  Enroll Now
                </Link>
                <Link 
                  href="/contact" 
                  className="block text-center text-white hover:text-yellow-400 transition font-medium"
                >
                  Schedule a Tour <ArrowRight className="inline w-4 h-4 ml-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* === FEATURE MODAL === */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={closeFeatureModal} 
        title={selectedFeature?.title || "Feature Details"}
      >
        {selectedFeature && (
          <div className="space-y-4">
            <div className="flex items-center text-yellow-400">
              {selectedFeature.icon}
              <h3 className="text-xl font-bold text-gray-900 ml-2">{selectedFeature.title}</h3>
            </div>
            
            <p className="text-gray-700">{selectedFeature.description}</p>
            
            <div 
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: selectedFeature.details }} 
            />
          </div>
        )}
      </Modal>
    </main>
  );
}