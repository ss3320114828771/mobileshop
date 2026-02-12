"use client";

import { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare,
  User,
  Smartphone,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [formStatus, setFormStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({
    type: null,
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setFormStatus({
        type: 'success',
        message: 'Thank you for contacting us! We will get back to you within 24 hours.'
      });
      setIsSubmitting(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    }, 1500);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+92 300 1234567", "+92 321 7654321"],
      action: "Call us now",
      color: "from-pink-500 to-rose-500",
      bgColor: "from-pink-500/20 to-rose-500/20"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@hafizsajid.com", "support@hafizsajid.com"],
      action: "Email us",
      color: "from-purple-500 to-indigo-500",
      bgColor: "from-purple-500/20 to-indigo-500/20"
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["123 Mobile Street", "Tech City, TC 12345"],
      action: "Get directions",
      color: "from-cyan-500 to-blue-500",
      bgColor: "from-cyan-500/20 to-blue-500/20"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon - Fri: 9:00 AM - 8:00 PM", "Sat - Sun: 10:00 AM - 6:00 PM"],
      action: "24/7 online support",
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-500/20 to-emerald-500/20"
    }
  ];

  const faqs = [
    {
      question: "What is your return policy?",
      answer: "We offer a 7-day hassle-free return policy on all products in their original condition."
    },
    {
      question: "Do you offer warranty on products?",
      answer: "Yes, all our products come with manufacturer warranty ranging from 6 months to 1 year."
    },
    {
      question: "How long does shipping take?",
      answer: "Free shipping takes 3-5 business days. Express shipping (additional cost) takes 1-2 business days."
    },
    {
      question: "Are your products authentic?",
      answer: "100% authentic products with original accessories and packaging."
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mb-4">
            <MessageSquare className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Contact Us
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 hover:scale-105 transition-all duration-500"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${info.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`} />
                
                <div className="relative">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${info.bgColor} mb-4`}>
                    <Icon className={`w-6 h-6 bg-gradient-to-r ${info.color} bg-clip-text text-transparent`} />
                  </div>
                  
                  <h3 className="text-white font-semibold text-lg mb-2">
                    {info.title}
                  </h3>
                  
                  <div className="space-y-1 mb-3">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-gray-400 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                  
                  <button className="text-pink-400 hover:text-pink-300 text-sm font-medium transition-colors">
                    {info.action} →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Contact Form & Map Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Contact Form */}
          <div className="glass-effect rounded-3xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-white mb-6">
              Send us a Message
            </h2>

            {formStatus.type && (
              <div className={`mb-6 p-4 rounded-xl flex items-start space-x-3 ${
                formStatus.type === 'success' 
                  ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30' 
                  : 'bg-gradient-to-r from-red-500/20 to-rose-500/20 border border-red-500/30'
              }`}>
                {formStatus.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                )}
                <p className={formStatus.type === 'success' ? 'text-green-400' : 'text-red-400'}>
                  {formStatus.message}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name Field */}
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
                  />
                </div>

                {/* Email Field */}
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                    className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your Phone Number"
                  className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
                />
              </div>

              {/* Subject Field */}
              <div className="relative">
                <Smartphone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors appearance-none"
                >
                  <option value="" disabled className="bg-gray-900">Select Subject</option>
                  <option value="general" className="bg-gray-900">General Inquiry</option>
                  <option value="support" className="bg-gray-900">Technical Support</option>
                  <option value="sales" className="bg-gray-900">Sales</option>
                  <option value="returns" className="bg-gray-900">Returns & Warranty</option>
                  <option value="other" className="bg-gray-900">Other</option>
                </select>
              </div>

              {/* Message Field */}
              <div className="relative">
                <MessageSquare className="absolute left-4 top-4 text-gray-400 w-5 h-5" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  required
                  rows={5}
                  className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5 ml-2" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Map & Social Section */}
          <div className="space-y-6">
            {/* Map */}
            <div className="glass-effect rounded-3xl p-6 h-64 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-cyan-500/20" />
              <div className="relative h-full w-full rounded-xl bg-gray-800 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-pink-400 mx-auto mb-2" />
                  <p className="text-white font-medium">123 Mobile Street</p>
                  <p className="text-gray-400 text-sm">Tech City, TC 12345</p>
                  <button className="mt-4 px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg text-white text-sm font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300">
                    Get Directions
                  </button>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-effect rounded-3xl p-6">
              <h3 className="text-white font-semibold text-lg mb-4">
                Connect With Us
              </h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: Facebook, label: "Facebook", color: "from-blue-600 to-blue-700", bgColor: "from-blue-600/20 to-blue-700/20" },
                  { icon: Twitter, label: "Twitter", color: "from-sky-400 to-sky-500", bgColor: "from-sky-400/20 to-sky-500/20" },
                  { icon: Instagram, label: "Instagram", color: "from-pink-500 to-purple-500", bgColor: "from-pink-500/20 to-purple-500/20" },
                  { icon: Youtube, label: "Youtube", color: "from-red-600 to-red-700", bgColor: "from-red-600/20 to-red-700/20" },
                ].map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href="#"
                      className="group relative flex-1 min-w-[120px] p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${social.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`} />
                      <div className="relative flex flex-col items-center space-y-2">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${social.bgColor}`}>
                          <Icon className={`w-5 h-5 bg-gradient-to-r ${social.color} bg-clip-text text-transparent`} />
                        </div>
                        <span className="text-white text-sm font-medium">
                          {social.label}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Support */}
            <div className="glass-effect rounded-3xl p-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl">
                  <Clock className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">
                    24/7 Quick Support
                  </h3>
                  <p className="text-gray-400 text-sm mb-2">
                    Get instant support through our live chat
                  </p>
                  <button className="text-pink-400 hover:text-pink-300 text-sm font-medium transition-colors">
                    Start Live Chat →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Frequently Asked Questions
              </span>
            </h2>
            <p className="text-gray-400 text-lg">
              Find answers to common questions about our products and services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 hover:scale-105 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500" />
                <div className="relative">
                  <h3 className="text-white font-semibold text-lg mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="glass-effect rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Stay updated with the latest products, exclusive offers, and tech news
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
              />
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl text-white font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}