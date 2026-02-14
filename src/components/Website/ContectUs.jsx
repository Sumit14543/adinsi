import React from 'react';
import { EmailIcon, PhoneIcon, SendIcon, SupportIcon } from '../../assets/SvgIcons/SvgIcons';

const ContactUs = () => {
  const contactInfo = [
    {
      id: 1,
      title: "Email",
      info: "hello@adinsi.app",
      icon: <EmailIcon className="w-5 h-5" />
    },
    {
      id: 2,
      title: "Support",
      info: "+1 (555) 014-2200",
      icon: <PhoneIcon className="w-5 h-5" />
    },
    {
      id: 3,
      title: "Assisted ordering",
      info: "+1 (555) 014-2201",
      icon: <SupportIcon className="w-5 h-5" />
    }
  ];

  return (
    <section id="contact" className="bg-light py-12 px-5 md:py-16 md:px-10 lg:py-20 lg:px-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16">
          
          {/* Left Side - Contact Information */}
          <div className="w-full lg:w-1/2">
            <div className="max-w-xl mx-auto lg:mx-0">
              <h1 className="text-2xl font-inter sm:text-3xl md:text-4xl lg:text-4xl  font-bold text-dark mb-4">
                LET'S STAY IN TOUCH
              </h1>
              
              <p className="text-gray font-inter  text-normalsm:text-md md:text-md lg:text-lg mb-6 sm:mb-8 md:mb-10">
                Have a question, a store suggestion, or feedback? We're here for it.
              </p>

              {/* Contact Info Cards */}
              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 md:mb-10 lg:mb-12">
                {contactInfo.map((item) => (
                  <div 
                    key={item.id}
                    className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg "
                  >
                    <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#1E3D8F1A] flex items-center justify-center">
                      <div className="w-4 h-4 sm:w-5 sm:h-5">
                        {item.icon}
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-ligh font-inter font-normal text-gray text-sm  mb-0.5 sm:mb-1">{item.title}</h3>
                      <p className="text-dark font-inter font-normal text-sm sm:text-base md:text-base">{item.info}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Response Time */}
              <div className="bg-[#1E3D8F0D] rounded-xl p-4 sm:p-5 md:p-6">
                <p className="text-dark font-inter font-normal text-sm ">
                  We respond within <span className="font-semibold  text-secondary ">24 hours</span>
                </p>
              </div>
            </div>
          </div>

          {/* Divider Line - Hidden on large screens */}
          <div className="lg:hidden border-t border-gray-300 my-4 sm:my-6"></div>

          {/* Right Side - Contact Form */}
          <div className="w-full lg:w-1/2">
            <div className="bg-light rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 lg:p-10 border border-gray-300 shadow-lg max-w-xl mx-auto lg:mx-0 lg:max-w-none">
              <div className="flex justify-center mb-4 sm:mb-6 md:mb-8">
                <h2 className="text-xl font-inter font-normal   text-dark text-center">
                  GET IN TOUCH
                </h2>
              </div>

              <form className="space-y-4 sm:space-y-5 md:space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-dark font-inter font-medium text-sm  mb-1 sm:mb-2" htmlFor="name">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Your name"
                    className="w-full px-3 sm:px-4 py-2 sm:py-4 font-inter font-normal bg-accent rounded-lg  outline-none transition-colors text-sm "
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-dark font-inter font-medium text-sm  mb-1 sm:mb-2" htmlFor="email">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="your@email.com"
                    className="w-full px-3 sm:px-4 py-2 sm:py-4 font-normal font-inter bg-accent rounded-lg  outline-none transition-colors text-sm "
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-dark font-inter font-medium text-sm  mb-1 sm:mb-2" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    placeholder="How can we help?"
                    rows="3"
                    className="w-full px-3 sm:px-4 py-2 sm:py-4 bg-accent rounded-lg  resize-none text-sm font-inter font-medium"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full font-inter font-semibold  bg-primary text-light  py-2 sm:py-3 px-4 sm:px-6 rounded-lg hover:bg-[#7db436] active:bg-[#6ca12d] transition-colors duration-300 flex items-center justify-center gap-1 sm:gap-2 text-sm "
                >
                  <SendIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;