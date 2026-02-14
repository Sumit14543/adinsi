import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  Search,
  Star,
  Truck,
  Shield,
  Clock,
  Heart,
  ChevronRight,
  ShoppingBag,
  Users,
  Award
} from 'lucide-react';
import Herosection from '../components/Website/Herosection';
import Problem from '../components/Website/Problem';
import WebNav from '../components/WebNav';
import Footer from '../components/Footer';
import Solution from '../components/Website/Solution';
import GrandmaMode from '../components/Website/GrandmaMode';
import Sectionfeatures from '../components/Website/Sectionfeatures';
import Safety from '../components/Website/Safety';
import ContactUs from '../components/Website/ContectUs';
import GetStarted from '../components/Website/GetStarted';

const Home = () => {
  


  

  return (
    <div className=" ">
      <WebNav />
      <Herosection />
      <Problem />
      <Solution/>
      <GrandmaMode/>
      <Sectionfeatures/>
      <Safety/>
      <ContactUs/>
      <GetStarted/>
      <Footer />


    </div>
  );
};

export default Home;