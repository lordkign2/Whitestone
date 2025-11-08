"use client";
import { motion, easeOut } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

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

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{type: 'success' | 'error', message: string} | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message');
      }
      
      setSubmitStatus({
        type: 'success',
        message: result.message || 'Thank you for your message! We\'ll get back to you soon.'
      });
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: (error as Error).message || 'Oops! Something went wrong. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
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
            Contact Us
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl opacity-90 max-w-3xl mx-auto"
          >
            We&apos;d love to hear from you. Reach out with any questions, comments, or enrollment inquiries.
          </motion.p>
        </div>
      </section>

      {/* === CONTACT INFO & FORM === */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-12"
          >
            {/* === CONTACT INFO === */}
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl font-bold text-blue-600 mb-6">Get In Touch</h2>
              <p className="text-gray-700 mb-8">
                Have questions about our programs or enrollment? Our friendly team is here to help.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Address</h3>
                    <p className="text-gray-700">A075 angwajarawa, faringada jos, plateau state Nigeria.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Phone</h3>
                    <p className="text-gray-700">+234 816 6074 852</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <p className="text-gray-700">whitestone@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Office Hours</h3>
                    <p className="text-gray-700">Monday - Friday: 8:00 AM - 4:00 PM</p>
                    <p className="text-gray-700">Saturday: 9:00 AM - 12:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <h3 className="font-semibold text-lg mb-4">School Tours</h3>
                <p className="text-gray-700 mb-4">
                  We encourage prospective families to visit our campus. Schedule a personalized tour with our admissions team.
                </p>
                <button className="bg-blue-600 text-white px-6 py-3 rounded-md shadow-brutal hover:bg-yellow-400 hover:text-gray-900 transition font-medium">
                  Schedule a Tour
                </button>
              </div>
            </motion.div>

            {/* === CONTACT FORM === */}
            <motion.div variants={fadeInUp}>
              <div className="bg-white p-8 rounded-xl shadow-brutal border-2 border-blue-600">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {submitStatus && (
                    <div className={`p-4 rounded-md ${submitStatus.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {submitStatus.message}
                    </div>
                  )}
                  
                  <div>
                    <label htmlFor="name" className="block text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-md focus:outline-none focus:border-blue-600"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-md focus:outline-none focus:border-blue-600"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-md focus:outline-none focus:border-blue-600"
                        placeholder="+44 20 7123 4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-gray-700 mb-2">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-md focus:outline-none focus:border-blue-600"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-gray-700 mb-2">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-md focus:outline-none focus:border-blue-600"
                      placeholder="Your message..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full bg-blue-600 text-white py-3 rounded-md shadow-brutal hover:bg-yellow-400 hover:text-gray-900 transition font-medium ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* === MAP SECTION === */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-blue-600 mb-4">Visit Our Campus</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Located in the heart of London, our campus offers a safe, inspiring environment for learning.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-gray-200 rounded-xl h-96 flex items-center justify-center border-2 border-dashed border-gray-400"
          >
            <div className="text-center">
              <MapPin className="w-12 h-12 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">Interactive Map</p>
              <p className="text-gray-500 mt-2">A075 angwajarawa, faringada jos, plateau state Nigeria.</p>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6 mt-12"
          >
            <motion.div variants={fadeInUp} className="bg-blue-50 p-6 rounded-xl text-center">
              <h3 className="font-bold text-lg mb-2">By Car</h3>
              <p className="text-gray-700">Free parking available on-site for visitors during school hours.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="bg-blue-50 p-6 rounded-xl text-center">
              <h3 className="font-bold text-lg mb-2">By Public Transport</h3>
              <p className="text-gray-700">Bus stop (Route 25) directly outside. Nearest tube station: 5-minute walk.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="bg-blue-50 p-6 rounded-xl text-center">
              <h3 className="font-bold text-lg mb-2">Walking & Cycling</h3>
              <p className="text-gray-700">Secure bike storage available. Walking routes clearly marked from surrounding areas.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}