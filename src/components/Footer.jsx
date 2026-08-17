import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaPhone, FaEnvelope, FaMapMarkerAlt
} from 'react-icons/fa';
import { Facebook, Instagram, Linkedin, WhiteLogo, Twitter, EmailIcon, PhoneIcon, LocationIcon } from '../assets/SvgIcons/SvgIcons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light border-top border-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-8 mb-12">
          {/* Logo and Description & Contact Info */}
          <div className="space-y-3">
            <div className="mb-8">
              {/* Logo/Brand */}
              <div className="flex items-center mb-5">
                <Link to="/" className="shrink-0 flex items-center">
                  <WhiteLogo />
                </Link>
              </div>

              <p className="text-gray-400 font-inter font-normal text-sm  max-w-md">
                Fast, fresh grocery delivery from your favorite local stores. Designed for everyone.
              </p>
            </div>
            <div className="space-y-3 text-sm text-normal  text-gray-400 ">
              <div className="flex items-start space-x-3">
                <EmailIcon stroke="currentColor" className="w-5 h-5mt-1" />
                <div>
                  <p className="">hello@adinsi.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <PhoneIcon stroke="currentColor" className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="">(123) 456-7890</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <LocationIcon stroke="currentColor" className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="">San Francisco, CA</p>
                </div>
              </div>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-base font-inter  font-semibold mb-4 text-light">Product</h3>
            <ul className="space-y-3 font-inter text-sm text-normal ">
              <li>
                <Link to="/features" className="text-gray-400 hover:text-light transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-gray-400 hover:text-light transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-400 hover:text-light transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/partner-stores" className="text-gray-400 hover:text-light transition-colors">
                  Partner Stores
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-base font-inter  font-semibold mb-4 text-light">Company</h3>
            <ul className="space-y-3 font-inter text-sm text-normal">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-gray-400 hover:text-light transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-light transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/press" className="text-gray-400 hover:text-light transition-colors">
                  Press
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-base font-inter  font-semibold mb-4 text-light">Support</h3>
            <ul className="space-y-3 font-inter text-sm text-normal">
              <li>
                <Link to="/help-center" className="text-gray-400 hover:text-light transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-light transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/assisted-ordering" className="text-gray-400 hover:text-light transition-colors">
                  Assisted Ordering
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="text-gray-400 hover:text-light transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-base font-inter  font-semibold mb-4 text-light">Legal</h3>
            <ul className="space-y-3 font-inter text-sm text-normal">
              <li>
                <Link to="/privacy-policy" className="text-gray-400 hover:text-light transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-gray-400 hover:text-light transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="text-gray-400 hover:text-light transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/gdpr" className="text-gray-400 hover:text-light transition-colors">
                  GDPR
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-600 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-right">
              <p className="text-gray-400 font-inter font-normal text-sm">
                © {currentYear} Adinsi. All rights reserved
              </p>
            </div>
            <div className="text-center md:text-right">
              {/* <p className="text-gray-500 mt-1"> Developed by Lumetech Technology Pvt. Ltd</p> */}
            </div>
            <div className="mb-4 md:mb-0">
              <div className="flex items-center space-x-4">
                <a href="#" className="w-10 h-10 text-gray-400 hover:text-light rounded-xl bg-gray-800 hover:bg-orange hover:shadow-lg hover:shadow-amber-600/50 flex items-center justify-center transition-all duration-300">
                  <Facebook stroke="currentColor" width={20} height={20}/>
                </a>
                <a href="#" className="w-10 h-10 text-gray-400 hover:text-light rounded-xl bg-gray-800 hover:bg-orange hover:shadow-lg hover:shadow-amber-600/50 flex items-center justify-center transition-colors">
                  <Twitter stroke="currentColor" width={20} height={20}/>
                </a>
                <a href="#" className="w-10 h-10 text-gray-400 hover:text-light rounded-xl bg-gray-800 hover:bg-orange hover:shadow-lg hover:shadow-amber-600/50 flex items-center justify-center transition-colors">
                  <Instagram stroke="currentColor" width={20} height={20}/>
                </a>
                <a href="#" className="w-10 h-10 text-gray-400 hover:text-light rounded-xl bg-gray-800 hover:bg-orange hover:shadow-lg hover:shadow-amber-600/50 flex items-center justify-center transition-colors">
                  <Linkedin stroke="currentColor"  width={20} height={20}/>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};



export default Footer;
