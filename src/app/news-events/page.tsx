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
      staggerChildren: 0.1,
    },
  },
};

const newsEvents = [
  {
    id: 1,
    title: "Annual Science Fair Winners Announced",
    date: "March 15, 2025",
    excerpt: "Our students showcased incredible projects at this year's science fair, with three Whitestone teams taking top honors.",
    content: `
      <p>We're thrilled to announce the winners of our Annual Science Fair, which took place on March 10th, 2025. This year's event saw record participation with over 120 projects from students across all grade levels.</p>
      
      <h4 className="font-bold text-lg my-3">First Place Winners:</h4>
      <ul className="list-disc pl-6 mb-4">
        <li>Year 6 - Team "Eco Innovators" for their solar-powered water purification system</li>
        <li>Year 4 - Emma Thompson for her study on plant growth in different soil types</li>
        <li>Year 2 - The "Mini Meteorologists" group for their weather prediction project</li>
      </ul>
      
      <p>The quality of projects was exceptional, demonstrating our students' creativity, scientific thinking, and dedication. Special recognition goes to our youngest participants in Reception who explored the properties of water with enthusiasm.</p>
      
      <p>Our judges were impressed by the real-world applications proposed by many students, showing how they're thinking about global challenges from an early age. The winning projects will advance to the Regional Science Fair in May.</p>
    `,
    image: "/images/science-fair.jpg",
    category: "Achievement",
  },
  {
    id: 2,
    title: "New Playground Equipment Installed",
    date: "February 28, 2025",
    excerpt: "Thanks to generous donations, we've upgraded our playground with new climbing structures and safety surfaces.",
    content: `
      <p>We're excited to announce the completion of our new playground installation, made possible through the incredible generosity of our parent community and local businesses.</p>
      
      <h4 className="font-bold text-lg my-3">New Features:</h4>
      <ul className="list-disc pl-6 mb-4">
        <li>Multi-level climbing structure for ages 5-11</li>
        <li>Interactive musical instruments</li>
        <li>Enhanced safety surfacing throughout the play area</li>
        <li>New swings and sliding equipment</li>
        <li>Shaded seating areas for parents and caregivers</li>
      </ul>
      
      <p>The new playground was designed with input from our students, who shared their dream play features during art class. We incorporated many of their ideas, including the musical wall and the "castle" climbing structure.</p>
      
      <p>Safety was our top priority during installation. All equipment meets the latest safety standards, and the new impact-absorbing surface exceeds regulatory requirements.</p>
      
      <p>We extend our heartfelt thanks to the Smith Family Foundation and Johnson Construction Ltd. for their major contributions to this project. The new playground is already a favorite among students!</p>
    `,
    image: "/images/playground.jpg",
    category: "Facility",
  },
  {
    id: 3,
    title: "Parent-Teacher Conference Dates",
    date: "February 10, 2025",
    excerpt: "Mark your calendars for our upcoming parent-teacher conferences. Sign-up sheets will be available next week.",
    content: `
      <p>We're pleased to announce the dates for our upcoming Parent-Teacher Conferences for the Spring term. These conferences provide an excellent opportunity to discuss your child's progress and development with their teachers.</p>
      
      <h4 className="font-bold text-lg my-3">Conference Schedule:</h4>
      <ul className="list-disc pl-6 mb-4">
        <li><strong>Early Years (Nursery & Reception):</strong> March 18-20, 2025</li>
        <li><strong>Key Stage 1 (Years 1-2):</strong> March 25-27, 2025</li>
        <li><strong>Key Stage 2 (Years 3-6):</strong> April 1-3, 2025</li>
      </ul>
      
      <p>Each conference will last approximately 20 minutes. Teachers will be available from 2:00 PM to 6:00 PM on scheduled days. We encourage all parents to attend, as these meetings are crucial for supporting your child's educational journey.</p>
      
      <h4 className="font-bold text-lg my-3">What to Expect:</h4>
      <ul className="list-disc pl-6 mb-4">
        <li>Review of academic progress and achievements</li>
        <li>Discussion of social and emotional development</li>
        <li>Goal setting for the remainder of the term</li>
        <li>Opportunity to ask questions and share concerns</li>
      </ul>
      
      <p>Sign-up sheets will be distributed through your child's classroom teacher next week. Please return your preferred time slot by the Friday before your conference week. If you're unable to attend during scheduled hours, please contact the school office to arrange an alternative time.</p>
    `,
    image: "/images/parent-meeting.jpg",
    category: "Event",
  },
  {
    id: 4,
    title: "Art Exhibition Opening Ceremony",
    date: "January 22, 2025",
    excerpt: "Join us for the opening of our annual student art exhibition featuring works from all grade levels.",
    content: `
      <p>We cordially invite you to the opening ceremony of our Annual Student Art Exhibition, showcasing the incredible creativity and talent of our students.</p>
      
      <h4 className="font-bold text-lg my-3">Exhibition Details:</h4>
      <ul className="list-disc pl-6 mb-4">
        <li><strong>Opening Ceremony:</strong> January 22, 2025 at 6:00 PM</li>
        <li><strong>Location:</strong> School Main Hall and Art Wing Gallery</li>
        <li><strong>Exhibition Dates:</strong> January 22 - February 15, 2025</li>
        <li><strong>Reception:</strong> Light refreshments will be served</li>
      </ul>
      
      <p>This year's exhibition features over 150 works from students across all grade levels, including paintings, sculptures, digital art, and mixed media pieces. The theme "Expressions of Nature" inspired many beautiful interpretations of our natural world.</p>
      
      <p>Special highlights include:
      <ul className="list-disc pl-6 mb-4">
        <li>A collaborative mural by Year 5 students</li>
        <li>Interactive digital art installations by Year 6</li>
        <li>A special display of pottery works by our Early Years students</li>
      </ul>
      </p>
      
      <p>The exhibition will be open to the public during school hours, and we encourage families and community members to visit. All pieces will be available for purchase, with proceeds supporting our art program.</p>
      
      <p>Please RSVP to the school office by January 18th. We look forward to celebrating our students' artistic achievements with you!</p>
    `,
    image: "/images/art-exhibition.jpg",
    category: "Event",
  },
  {
    id: 5,
    title: "Winter Sports Tournament Results",
    date: "December 18, 2024",
    excerpt: "Congratulations to our basketball and swimming teams for their outstanding performance in the regional tournament.",
    content: `
      <p>We're proud to announce the outstanding results from our Winter Sports Tournament, where our teams demonstrated exceptional skill, sportsmanship, and determination.</p>
      
      <h4 className="font-bold text-lg my-3">Basketball Tournament Results:</h4>
      <ul className="list-disc pl-6 mb-4">
        <li><strong>Year 6 Boys Team:</strong> 1st Place</li>
        <li><strong>Year 5 Girls Team:</strong> 2nd Place</li>
        <li><strong>Year 4 Mixed Team:</strong> 3rd Place</li>
      </ul>
      
      <h4 className="font-bold text-lg my-3">Swimming Competition Results:</h4>
      <ul className="list-disc pl-6 mb-4">
        <li><strong>Individual Medley (Year 6):</strong> 1st Place - Michael Park</li>
        <li><strong>Freestyle Relay (Year 5):</strong> 2nd Place</li>
        <li><strong>Backstroke (Year 4):</strong> 3rd Place - Sarah Johnson</li>
      </ul>
      
      <p>Our coaches are incredibly proud of all participants, noting significant improvement in technique and teamwork throughout the season. The sportsmanship displayed by all our athletes was exemplary, with several commendations from tournament officials.</p>
      
      <p>Special recognition goes to our Year 6 captain, James Wilson, who was awarded the Tournament Sportsmanship Award. Our swimming coach, Ms. Roberts, was also recognized for outstanding coaching excellence.</p>
      
      <p>The success of our teams reflects the dedication of our students, coaches, and supportive families. We look forward to building on this momentum in the Spring sports season.</p>
    `,
    image: "/images/sports.jpg",
    category: "Sports",
  },
  {
    id: 6,
    title: "Holiday Concert Performance",
    date: "December 15, 2024",
    excerpt: "Our talented musicians and singers delighted audiences with a magical holiday concert in the school auditorium.",
    content: `
      <p>What a magical evening we had at our Annual Holiday Concert on December 15th! The auditorium was filled with the sounds of joy as our talented students performed for a captivated audience of families, staff, and community members.</p>
      
      <h4 className="font-bold text-lg my-3">Performance Highlights:</h4>
      <ul className="list-disc pl-6 mb-4">
        <li>Nursery & Reception Choir - "Winter Wonderland"</li>
        <li>Year 1-2 Ensemble - "Jingle Bells" (various instruments)</li>
        <li>Year 3 Orchestra - "Sleigh Ride"</li>
        <li>Year 4 Choir - "Silent Night" (in four-part harmony)</li>
        <li>Year 5 Band - Medley of holiday classics</li>
        <li>Year 6 Chamber Choir - "O Holy Night" (solo by Emma Rodriguez)</li>
      </ul>
      
      <p>The evening featured over 120 student performers, showcasing talents in voice, strings, woodwinds, brass, and percussion. Special thanks to our music teachers, Mr. Thompson and Ms. Lee, for their countless hours of preparation and dedication.</p>
      
      <p>The highlight of the evening was the debut performance of our student-composed piece, "A Whitestone Winter," written by our Year 6 students. The composition incorporated themes of community, learning, and joy that define our school.</p>
      
      <p>Proceeds from ticket sales and the holiday bake sale will support our music program's scholarship fund, ensuring that all students have access to quality music education regardless of financial circumstances.</p>
      
      <p>We extend our heartfelt gratitude to all performers, families, volunteers, and audience members who made this celebration possible. Photos from the concert will be available on our school website next week.</p>
    `,
    image: "/images/concert.jpg",
    category: "Performance",
  },
];

const NewsCard = ({ item, onOpen }: { item: typeof newsEvents[0]; onOpen: () => void }) => {
  return (
    <motion.div
      variants={fadeInUp}
      className="bg-white rounded-xl overflow-hidden shadow-brutal border-2 border-blue-600 hover:shadow-lg transition-all duration-300"
    >
      <div className="h-48 bg-gray-200 relative">
        <div className="bg-gray-300 border-2 border-dashed rounded-xl w-full h-full" />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-semibold bg-yellow-400 text-gray-900 px-3 py-1 rounded-full">
            {item.category}
          </span>
          <span className="text-sm text-gray-500">{item.date}</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
        <p className="text-gray-700 mb-4">{item.excerpt}</p>
        <button 
          onClick={onOpen}
          className="text-blue-600 font-medium hover:text-yellow-400 transition"
        >
          Read More →
        </button>
      </div>
    </motion.div>
  );
};

// Define the event type
type EventType = {
  id: number;
  date: string;
  time: string;
  title: string;
  description: string;
};

export default function NewsEventsPage() {
  const [selectedNews, setSelectedNews] = useState<typeof newsEvents[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{type: 'success' | 'error', message: string} | null>(null);
  const [calendarStatus, setCalendarStatus] = useState<{id: number, message: string} | null>(null);

  const openNewsModal = (newsItem: typeof newsEvents[0]) => {
    setSelectedNews(newsItem);
    setIsModalOpen(true);
  };

  const closeNewsModal = () => {
    setIsModalOpen(false);
    setSelectedNews(null);
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to subscribe');
      }
      
      setSubmitStatus({
        type: 'success',
        message: result.message || 'Thank you for subscribing!'
      });
      setEmail("");
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: (error as Error).message || 'Oops! Something went wrong. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddToCalendar = async (event: EventType) => {
    setCalendarStatus({ id: event.id, message: 'Adding to calendar...' });
    
    try {
      // add calendar API later
      // For now, we'll simulate the process
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCalendarStatus({ id: event.id, message: 'Added to calendar!' });
      
      // Clear the status after 3 seconds
      setTimeout(() => {
        setCalendarStatus(null);
      }, 3000);
    } catch (error) {
      setCalendarStatus({ id: event.id, message: 'Failed to add to calendar' });
      
      // Clear the status after 3 seconds
      setTimeout(() => {
        setCalendarStatus(null);
      }, 3000);
    }
  };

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
            News & Events
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl opacity-90 max-w-3xl mx-auto"
          >
            Stay updated with the latest happenings, achievements, and upcoming events at Whitestone Schools.
          </motion.p>
        </div>
      </section>

      {/* === NEWS GRID === */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
              Latest Updates
            </h2>
            <p className="text-gray-700 max-w-3xl mx-auto text-lg">
              Discover what&apos;s happening in our school community.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {newsEvents.map((item) => (
              <NewsCard 
                key={item.id} 
                item={item} 
                onOpen={() => openNewsModal(item)} 
              />
            ))}
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button className="bg-blue-600 text-white px-6 py-3 rounded-md shadow-brutal hover:bg-yellow-400 hover:text-gray-900 transition font-medium">
              Load More Articles
            </button>
          </motion.div>
        </div>
      </section>

      {/* === UPCOMING EVENTS === */}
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
              Upcoming Events
            </h2>
            <p className="text-gray-700 max-w-3xl mx-auto text-lg">
              Mark your calendars for these exciting events.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6 max-w-4xl mx-auto"
          >
            {[
              {
                id: 1,
                date: "April 5, 2025",
                time: "9:00 AM - 3:00 PM",
                title: "Spring Festival",
                description: "Annual celebration with games, food, and family activities.",
              },
              {
                id: 2,
                date: "April 18, 2025",
                time: "6:00 PM - 8:00 PM",
                title: "Parent Workshop: Digital Wellness",
                description: "Learn strategies to help children navigate technology responsibly.",
              },
              {
                id: 3,
                date: "May 3, 2025",
                time: "10:00 AM - 12:00 PM",
                title: "Book Fair",
                description: "Browse and purchase books to encourage summer reading.",
              },
              {
                id: 4,
                date: "May 20, 2025",
                time: "2:00 PM - 4:00 PM",
                title: "Grade 6 Graduation Ceremony",
                description: "Celebrate our graduating students' achievements.",
              },
            ].map((event) => (
              <motion.div
                key={event.id}
                variants={fadeInUp}
                className="flex flex-col md:flex-row items-start md:items-center p-6 bg-blue-50 border-l-4 border-blue-600 rounded-r-xl shadow"
              >
                <div className="mb-4 md:mb-0 md:mr-6">
                  <div className="text-2xl font-bold text-blue-600">{event.date}</div>
                  <div className="text-gray-600">{event.time}</div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                  <p className="text-gray-700">{event.description}</p>
                </div>
                <div className="mt-4 md:mt-0 flex flex-col items-end">
                  <button 
                    onClick={() => handleAddToCalendar(event)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md shadow-brutal hover:bg-yellow-400 hover:text-gray-900 transition whitespace-nowrap"
                  >
                    Add to Calendar
                  </button>
                  {calendarStatus && calendarStatus.id === event.id && (
                    <span className="text-sm mt-2 text-green-600">
                      {calendarStatus.message}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* === NEWSLETTER SIGNUP === */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-sky-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Informed
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for weekly updates, event reminders, and school announcements.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              {submitStatus && (
                <div className={`p-3 rounded-md ${submitStatus.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {submitStatus.message}
                </div>
              )}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-grow px-4 py-3 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                required
              />
              <button 
                type="submit"
                disabled={isSubmitting}
                className={`bg-yellow-400 text-gray-900 px-6 py-3 rounded-md shadow-brutal hover:bg-white transition font-medium whitespace-nowrap ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* === NEWS MODAL === */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={closeNewsModal} 
        title={selectedNews?.title || "News Details"}
      >
        {selectedNews && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold bg-yellow-400 text-gray-900 px-3 py-1 rounded-full">
                {selectedNews.category}
              </span>
              <span className="text-sm text-gray-500">{selectedNews.date}</span>
            </div>
            
            <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="bg-gray-300 border-2 border-dashed rounded-xl w-full h-full" />
            </div>
            
            <div 
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: selectedNews.content }} 
            />
          </div>
        )}
      </Modal>
    </main>
  );
}