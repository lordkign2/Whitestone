"use client";
import { motion, easeOut } from "framer-motion";
import { useState } from "react";
import Modal from "@/components/Modal";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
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

const CurriculumSection = () => {
  const [selectedCurriculum, setSelectedCurriculum] = useState<{
    title: string;
    age: string;
    description: string;
    details: string;
    icon: string;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const curricula = [
    {
      title: "Early Years Foundation Stage (EYFS)",
      age: "Ages 3-5",
      description: "Play-based learning that focuses on communication, physical development, and personal, social, and emotional development.",
      details: `
        <p>Our Early Years Foundation Stage curriculum is designed to provide a nurturing and stimulating environment where young children can develop foundational skills through play-based learning.</p>
        
        <h4 className="font-bold text-lg my-3">Key Learning Areas:</h4>
        <ul className="list-disc pl-6 mb-4">
          <li>Communication and Language Development</li>
          <li>Physical Development and Coordination</li>
          <li>Personal, Social and Emotional Growth</li>
          <li>Literacy and Early Reading Skills</li>
          <li>Mathematics Concepts and Number Sense</li>
          <li>Understanding the World Around Them</li>
          <li>Expressive Arts and Design</li>
        </ul>
        
        <p>Our experienced early years educators create rich learning environments with both indoor and outdoor activities that encourage exploration, creativity, and social interaction. We maintain small class sizes to ensure each child receives personalized attention and support.</p>
        
        <h4 className="font-bold text-lg my-3">Assessment Approach:</h4>
        <p>We use ongoing observational assessments to track each child's progress and development. Our approach focuses on celebrating achievements and identifying areas where additional support may be beneficial.</p>
      `,
      icon: "🧸",
    },
    {
      title: "Key Stage 1 (KS1)",
      age: "Ages 5-7",
      description: "Building foundational literacy and numeracy skills through engaging, hands-on activities.",
      details: `
        <p>Key Stage 1 encompasses Year 1 and Year 2, where we focus on developing core academic skills while maintaining a playful and engaging learning environment.</p>
        
        <h4 className="font-bold text-lg my-3">Core Subjects:</h4>
        <ul className="list-disc pl-6 mb-4">
          <li>English Language and Reading</li>
          <li>Mathematics</li>
          <li>Science</li>
          <li>History and Geography</li>
          <li>Art and Design</li>
          <li>Music</li>
          <li>Physical Education</li>
          <li>Computing</li>
        </ul>
        
        <p>Our curriculum emphasizes hands-on learning experiences that make abstract concepts tangible and understandable. We use a variety of teaching methods including group work, individual projects, and interactive technology to engage all learning styles.</p>
        
        <h4 className="font-bold text-lg my-3">Transition Support:</h4>
        <p>We provide additional support during the transition from Early Years to Key Stage 1, helping children adapt to more structured learning while maintaining their curiosity and enthusiasm for education.</p>
      `,
      icon: "📚",
    },
    {
      title: "Key Stage 2 (KS2)",
      age: "Ages 7-11",
      description: "Expanding knowledge across subjects with critical thinking and problem-solving emphasis.",
      details: `
        <p>Key Stage 2 covers Years 3 through 6, where students develop deeper understanding across all subjects while building independence and critical thinking skills.</p>
        
        <h4 className="font-bold text-lg my-3">Advanced Learning Areas:</h4>
        <ul className="list-disc pl-6 mb-4">
          <li>Advanced Literacy and Creative Writing</li>
          <li>Complex Mathematical Concepts and Problem Solving</li>
          <li>Scientific Inquiry and Experimentation</li>
          <li>Historical Analysis and Cultural Studies</li>
          <li>Geographical Investigations</li>
          <li>Foreign Language Introduction (French/Spanish)</li>
          <li>Design and Technology Projects</li>
          <li>Advanced Art Techniques and Art History</li>
        </ul>
        
        <p>Our KS2 curriculum prepares students for the transition to secondary education by developing research skills, analytical thinking, and collaborative abilities. Students engage in longer-term projects that integrate multiple subjects and develop presentation skills.</p>
        
        <h4 className="font-bold text-lg my-3">Preparation for Future Learning:</h4>
        <p>We focus on developing study skills, time management, and self-advocacy to prepare students for the increased independence required in secondary school.</p>
      `,
      icon: "🔬",
    },
  ];

  const openCurriculumModal = (curriculum: typeof curricula[0]) => {
    setSelectedCurriculum(curriculum);
    setIsModalOpen(true);
  };

  const closeCurriculumModal = () => {
    setIsModalOpen(false);
    setSelectedCurriculum(null);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
            Our Curriculum
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg">
            We offer a balanced, comprehensive curriculum designed to foster academic excellence, creativity, and personal growth.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {curricula.map((curriculum, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-blue-50 border-2 border-blue-600 rounded-xl p-8 shadow-brutal hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="text-4xl mb-4">{curriculum.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{curriculum.title}</h3>
              <p className="text-yellow-400 font-medium mb-3">{curriculum.age}</p>
              <p className="text-gray-700 flex-grow">{curriculum.description}</p>
              <button 
                onClick={() => openCurriculumModal(curriculum)}
                className="mt-4 text-blue-600 font-medium hover:text-yellow-400 transition self-start"
              >
                See More Details →
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* === CURRICULUM MODAL === */}
        <Modal 
          isOpen={isModalOpen} 
          onClose={closeCurriculumModal} 
          title={selectedCurriculum?.title || "Curriculum Details"}
        >
          {selectedCurriculum && (
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="text-3xl mr-3">{selectedCurriculum.icon}</span>
                <span className="text-yellow-400 font-medium">{selectedCurriculum.age}</span>
              </div>
              
              <div 
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: selectedCurriculum.details }} 
              />
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
};

const ClassLevelsSection = () => {
  const classes = [
    { name: "Nursery", age: "Ages 3-4", size: "15 students", teacher: "2 teachers" },
    { name: "Reception", age: "Ages 4-5", size: "20 students", teacher: "2 teachers" },
    { name: "Year 1", age: "Ages 5-6", size: "25 students", teacher: "1 teacher" },
    { name: "Year 2", age: "Ages 6-7", size: "25 students", teacher: "1 teacher" },
    { name: "Year 3", age: "Ages 7-8", size: "28 students", teacher: "1 teacher" },
    { name: "Year 4", age: "Ages 8-9", size: "28 students", teacher: "1 teacher" },
    { name: "Year 5", age: "Ages 9-10", size: "30 students", teacher: "1 teacher" },
    { name: "Year 6", age: "Ages 10-11", size: "30 students", teacher: "1 teacher" },
  ];

  return (
    <section className="py-20 bg-sky-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
            Class Levels
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg">
            Small class sizes ensure personalized attention and optimal learning outcomes for every student.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {classes.map((cls, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white border-2 border-blue-600 rounded-xl p-6 text-center shadow-brutal hover:shadow-lg transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2">{cls.name}</h3>
              <p className="text-yellow-400 font-medium mb-2">{cls.age}</p>
              <div className="text-sm text-gray-700 space-y-1">
                <p>Class Size: {cls.size}</p>
                <p>{cls.teacher}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const ExtracurricularSection = () => {
  const [selectedActivity, setSelectedActivity] = useState<{
    name: string;
    description: string;
    details: string;
    icon: string;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activities = [
    { 
      name: "Sports Club", 
      description: "Football, basketball, swimming, and athletics", 
      icon: "⚽",
      details: `
        <p>Our comprehensive sports program develops physical fitness, teamwork, and healthy competition among students.</p>
        
        <h4 className="font-bold text-lg my-3">Sports Offered:</h4>
        <ul class="list-disc pl-6 mb-4">
          <li>Football (Soccer) - Teams for all ages</li>
          <li>Basketball - Competitive and recreational leagues</li>
          <li>Swimming - Learn-to-swim and competitive training</li>
          <li>Athletics - Track and field events</li>
          <li>Tennis - Beginner to intermediate instruction</li>
        </ul>
        
        <p>Our certified coaches emphasize skill development, sportsmanship, and personal growth. Students participate in inter-school competitions and our annual Sports Day.</p>
        
        <h4 class="font-bold text-lg my-3">Health and Wellness Focus:</h4>
        <p>We promote lifelong fitness habits through our sports program, teaching students the importance of physical activity for overall well-being.</p>
      `
    },
    { 
      name: "Arts & Crafts", 
      description: "Drawing, painting, pottery, and sculpture", 
      icon: "🎨",
      details: `
        <p>Our arts and crafts program nurtures creativity and self-expression through various artistic mediums and techniques.</p>
        
        <h4 class="font-bold text-lg my-3">Creative Disciplines:</h4>
        <ul class="list-disc pl-6 mb-4">
          <li>Drawing and Sketching - Traditional and digital</li>
          <li>Painting - Watercolor, acrylic, and mixed media</li>
          <li>Pottery and Ceramics - Hand-building and wheel techniques</li>
          <li>Sculpture - Various materials and methods</li>
          <li>Textile Arts - Sewing, weaving, and fabric design</li>
        </ul>
        
        <p>Students work with professional artists and visit local galleries and museums. Our annual Art Exhibition showcases student creations.</p>
        
        <h4 class="font-bold text-lg my-3">Creative Development:</h4>
        <p>We encourage risk-taking and experimentation in a supportive environment, helping students develop confidence in their artistic abilities.</p>
      `
    },
    { 
      name: "Music Program", 
      description: "Instrumental lessons and choir practice", 
      icon: "🎵",
      details: `
        <p>Our music program develops musical skills, appreciation, and performance abilities across various genres and instruments.</p>
        
        <h4 class="font-bold text-lg my-3">Program Components:</h4>
        <ul class="list-disc pl-6 mb-4">
          <li>Instrumental Instruction - Piano, violin, guitar, drums</li>
          <li>Vocal Training - Individual and group singing</li>
          <li>Music Theory - Reading, writing, and composition</li>
          <li>Ensemble Performance - Orchestra, band, and choir</li>
          <li>Music Technology - Digital composition and recording</li>
        </ul>
        
        <p>Students perform in seasonal concerts, school assemblies, and community events. We have partnerships with local music institutions for advanced instruction.</p>
        
        <h4 class="font-bold text-lg my-3">Musical Growth:</h4>
        <p>Our program emphasizes both technical skill development and musical expression, fostering a lifelong appreciation for music.</p>
      `
    },
    { 
      name: "Drama Club", 
      description: "Theater performances and public speaking", 
      icon: "🎭",
      details: `
        <p>Our drama club builds confidence, creativity, and communication skills through theatrical performance and dramatic arts.</p>
        
        <h4 class="font-bold text-lg my-3">Activities Include:</h4>
        <ul class="list-disc pl-6 mb-4">
          <li>Acting Techniques - Character development and stage presence</li>
          <li>Play Production - Full-scale performances twice per year</li>
          <li>Public Speaking - Presentation skills and confidence building</li>
          <li>Improvisation - Creative thinking and quick responses</li>
          <li>Technical Theater - Lighting, sound, and stage management</li>
        </ul>
        
        <p>Students participate in our annual drama festival and collaborate with local theater groups. The program emphasizes collaboration and creative problem-solving.</p>
        
        <h4 class="font-bold text-lg my-3">Personal Development:</h4>
        <p>Drama education enhances empathy, self-expression, and communication skills that benefit students in all areas of life.</p>
      `
    },
    { 
      name: "Science Club", 
      description: "Experiments and STEM activities", 
      icon: "🔬",
      details: `
        <p>Our science club encourages scientific inquiry, experimentation, and exploration of STEM fields through hands-on activities.</p>
        
        <h4 class="font-bold text-lg my-3">Club Activities:</h4>
        <ul class="list-disc pl-6 mb-4">
          <li>Scientific Experiments - Chemistry, physics, and biology investigations</li>
          <li>Robotics - Programming and building automated devices</li>
          <li>Engineering Challenges - Design and problem-solving projects</li>
          <li>Environmental Science - Ecology and conservation projects</li>
          <li>Science Fairs - Competitions and presentations</li>
        </ul>
        
        <p>Students participate in regional science competitions and collaborate with local universities on special projects. We emphasize real-world applications of scientific concepts.</p>
        
        <h4 class="font-bold text-lg my-3">Innovation Focus:</h4>
        <p>Our program develops critical thinking skills and encourages students to pursue interests in science, technology, engineering, and mathematics.</p>
      `
    },
    { 
      name: "Language Club", 
      description: "French, Spanish, and Mandarin lessons", 
      icon: "🌍",
      details: `
        <p>Our language club introduces students to world languages and cultures, fostering global awareness and communication skills.</p>
        
        <h4 class="font-bold text-lg my-3">Languages Offered:</h4>
        <ul class="list-disc pl-6 mb-4">
          <li>French - Conversational skills and cultural studies</li>
          <li>Spanish - Language basics and Latin American culture</li>
          <li>Mandarin - Character writing and Chinese traditions</li>
        </ul>
        
        <p>Students participate in cultural celebrations, language exchanges with international schools, and our annual International Festival. We emphasize practical communication skills.</p>
        
        <h4 class="font-bold text-lg my-3">Global Citizenship:</h4>
        <p>Language learning promotes cultural understanding and prepares students for an interconnected world. Students develop appreciation for diversity and different perspectives.</p>
      `
    },
  ];

  const openActivityModal = (activity: typeof activities[0]) => {
    setSelectedActivity(activity);
    setIsModalOpen(true);
  };

  const closeActivityModal = () => {
    setIsModalOpen(false);
    setSelectedActivity(null);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
            Extracurricular Activities
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg">
            Beyond academics, we offer diverse activities to develop talents and interests.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="flex items-start p-6 bg-blue-50 border-2 border-yellow-400 rounded-xl shadow-brutal hover:shadow-lg transition-all duration-300"
            >
              <div className="text-3xl mr-4">{activity.icon}</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{activity.name}</h3>
                <p className="text-gray-700">{activity.description}</p>
                <button 
                  onClick={() => openActivityModal(activity)}
                  className="mt-2 text-blue-600 font-medium hover:text-yellow-400 transition text-sm"
                >
                  Learn More →
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* === ACTIVITY MODAL === */}
        <Modal 
          isOpen={isModalOpen} 
          onClose={closeActivityModal} 
          title={selectedActivity?.name || "Activity Details"}
        >
          {selectedActivity && (
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="text-3xl mr-3">{selectedActivity.icon}</span>
              </div>
              
              <p className="text-gray-700">{selectedActivity.description}</p>
              
              <div 
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: selectedActivity.details }} 
              />
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
};

const LearningApproachSection = () => {
  const approaches = [
    {
      title: "Student-Centered Learning",
      description: "We tailor our teaching methods to each child's unique learning style and pace.",
    },
    {
      title: "Inquiry-Based Approach",
      description: "Encouraging curiosity and critical thinking through exploration and questioning.",
    },
    {
      title: "Collaborative Environment",
      description: "Promoting teamwork and peer learning to build social skills and confidence.",
    },
    {
      title: "Technology Integration",
      description: "Using digital tools to enhance learning experiences and prepare students for the future.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-sky-600 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Learning Approach
          </h2>
          <p className="text-white/90 max-w-3xl mx-auto text-lg">
            We believe in holistic education that nurtures intellectual, emotional, and social development.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {approaches.map((approach, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20"
            >
              <h3 className="text-xl font-bold mb-4 text-yellow-400">{approach.title}</h3>
              <p className="text-white/90">{approach.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default function AcademicsPage() {
  return (
    <main className="bg-white text-gray-900">
      {/* === HERO SECTION === */}
      <section className="relative bg-gradient-to-b from-blue-600 to-sky-700 text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Academic Excellence
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl opacity-90 max-w-3xl mx-auto"
          >
            Discover our comprehensive curriculum designed to inspire curiosity, creativity, and critical thinking in every student.
          </motion.p>
        </div>
      </section>

      <CurriculumSection />
      <ClassLevelsSection />
      <LearningApproachSection />
      <ExtracurricularSection />

      {/* === CTA SECTION === */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-6">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto">
              Join our community of learners and discover the Whitestone difference.
            </p>
            <a
              href="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-md shadow-brutal hover:bg-yellow-400 hover:text-gray-900 transition font-medium text-lg"
            >
              Enroll Now
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}