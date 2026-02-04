import React, { useState } from 'react';
import { 
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, 
  FaTruck, FaShieldAlt, FaStar, FaWhatsapp
} from 'react-icons/fa';
import { MdOutlineSupportAgent } from 'react-icons/md';
import { HiOutlineMailOpen } from 'react-icons/hi';

const Contactus = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: <FaPhone className="text-2xl" />,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
      description: "24/7 Customer Support",
      color: "bg-blue-50 text-blue-600 border-blue-200"
    },
    {
      icon: <FaEnvelope className="text-2xl" />,
      title: "Email Us",
      details: ["support@freshmart.com", "orders@freshmart.com"],
      description: "Response within 2 hours",
      color: "bg-green-50 text-green-600 border-green-200"
    },
    {
      icon: <FaMapMarkerAlt className="text-2xl" />,
      title: "Visit Us",
      details: ["123 Fresh Street", "Grocery District, NY 10001"],
      description: "Multiple locations available",
      color: "bg-orange-50 text-orange-600 border-orange-200"
    },
    {
      icon: <FaClock className="text-2xl" />,
      title: "Store Hours",
      details: ["Mon-Sun: 6:00 AM - 11:00 PM", "24/7 Online Orders"],
      description: "Fresh delivery around the clock",
      color: "bg-purple-50 text-purple-600 border-purple-200"
    }
  ];

  const services = [
    { icon: <FaTruck />, text: "Same Day Delivery" },
    { icon: <FaShieldAlt />, text: "Quality Guarantee" },
    { icon: <FaStar />, text: "Freshness Promise" },
    { icon: <MdOutlineSupportAgent />, text: "24/7 Support" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-green-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-green-600 to-emerald-700 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact FreshMart Grocery</h1>
            <p className="text-xl text-green-100 mb-8">
              We're here to help with your grocery needs. Fresh answers, always.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://wa.me/15551234567" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors"
              >
                <FaWhatsapp className="text-xl" />
                Chat on WhatsApp
              </a>
              <a 
                href="tel:+15551234567" 
                className="bg-white text-green-700 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors"
              >
                <FaPhone />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Services Banner */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-3">
                  <span className="text-green-600 text-xl">{service.icon}</span>
                </div>
                <p className="font-semibold text-gray-800">{service.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <HiOutlineMailOpen className="text-2xl text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Send Us a Message</h2>
                <p className="text-gray-600">We'll respond within 2 hours</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                  >
                    <option value="">Select a subject</option>
                    <option value="order">Order Issue</option>
                    <option value="delivery">Delivery Query</option>
                    <option value="quality">Quality Concern</option>
                    <option value="product">Product Availability</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition resize-none"
                  placeholder="Tell us about your grocery needs, concerns, or suggestions..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-4 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Get in Touch</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((info, index) => (
                <div 
                  key={index} 
                  className={`${info.color} border rounded-xl p-6 hover:shadow-lg transition-shadow`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-white shadow-sm">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">{info.title}</h3>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-700 mb-1">{detail}</p>
                      ))}
                      <p className="text-sm text-gray-500 mt-2">{info.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {[
                  {
                    q: "What are your delivery hours?",
                    a: "We deliver daily from 7:00 AM to 11:00 PM. Same-day delivery available for orders placed before 8:00 PM."
                  },
                  {
                    q: "Do you accept returns?",
                    a: "Yes! We accept returns within 24 hours for any quality issues. Freshness guaranteed or your money back."
                  },
                  {
                    q: "Is there a minimum order amount?",
                    a: "Minimum order for free delivery is $35. Orders below $35 have a $4.99 delivery fee."
                  }
                ].map((faq, index) => (
                  <details key={index} className="group border-b border-gray-200 pb-4">
                    <summary className="flex justify-between items-center cursor-pointer list-none">
                      <span className="font-semibold text-gray-800">{faq.q}</span>
                      <span className="text-green-600 group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="mt-2 text-gray-600">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>

            {/* Live Chat */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MdOutlineSupportAgent className="text-2xl text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Live Chat Support</h3>
                  <p className="text-gray-600">Available now</p>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors">
                  Start Live Chat
                </button>
                <button className="flex-1 border border-blue-600 text-blue-600 hover:bg-blue-50 py-3 rounded-lg font-semibold transition-colors">
                  Schedule Callback
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 border-b">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Visit Our Store</h2>
            <p className="text-gray-600">Experience freshness in person</p>
          </div>
          <div className="h-96 bg-gradient-to-r from-green-100 to-emerald-100 flex items-center justify-center">
            <div className="text-center">
              <FaMapMarkerAlt className="text-5xl text-green-600 mx-auto mb-4" />
              <p className="text-gray-700 font-semibold">Interactive Map Here</p>
              <p className="text-gray-500">(Integration with Google Maps or similar service)</p>
              <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                Get Directions
              </button>
            </div>
          </div>
          <div className="p-6 bg-gray-50">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="font-semibold text-gray-900">Free Parking</p>
                <p className="text-gray-600 text-sm">Ample parking available</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Wheelchair Access</p>
                <p className="text-gray-600 text-sm">Fully accessible store</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">Fresh Samples</p>
                <p className="text-gray-600 text-sm">Taste before you buy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contactus;