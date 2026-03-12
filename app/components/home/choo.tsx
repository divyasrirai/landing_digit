import React from 'react';
import { Mail, MapPin, Phone, Facebook, Twitter, Linkedin } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-[#7c7fff] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Decorative Shapes */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-white rotate-45 transform"></div>
        <div className="absolute bottom-[10%] left-[-5%] w-64 h-20 bg-white opacity-40 rotate-12 transform"></div>
      </div>

      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-visible relative z-10">
        
        {/* Left Side: The Form */}
        <div className="w-full md:w-3/5 p-8 md:p-12">
          <h1 className="text-3xl font-bold text-[#5e62d1] mb-2">Get In Touch</h1>
          <p className="text-gray-500 mb-8 font-medium">We are here for you! How can we help?</p>
          
          <form className="space-y-4">
            <input 
              type="text" 
              placeholder="Enter your name" 
              className="w-full p-4 bg-gray-50 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7c7fff] transition"
            />
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="w-full p-4 bg-gray-50 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7c7fff] transition"
            />
            <textarea 
              placeholder="Go ahead, we are listening..." 
              rows={5}
              className="w-full p-4 bg-gray-50 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7c7fff] transition resize-none"
            ></textarea>
            
            <button className="w-full bg-[#5e62d1] text-white font-bold py-4 rounded-lg hover:bg-[#4d51b5] transition-colors shadow-lg mt-4">
              Submit
            </button>
          </form>
        </div>

        {/* Right Side: Info & Illustration */}
        <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col justify-between relative">
          
          {/* Illustration Area */}
          <div className="hidden md:flex flex-col items-center mb-8">
             {/* Using a placeholder for the illustration in the image */}
             <div className="relative w-48 h-48">
                <div className="absolute inset-0 bg-blue-50 rounded-full opacity-50 blur-2xl"></div>
                <img 
                  src="https://illustrations.popsy.co/purple/customer-support.svg" 
                  alt="Illustration" 
                  className="relative z-10 w-full h-full object-contain"
                />
             </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-6 text-gray-600">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-[#5e62d1] rounded-full">
                <MapPin size={20} />
              </div>
              <span className="text-sm font-medium">674 Washington Avenue</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-[#5e62d1] rounded-full">
                <Phone size={20} />
              </div>
              <span className="text-sm font-medium">602-215-4143</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-[#5e62d1] rounded-full">
                <Mail size={20} />
              </div>
              <span className="text-sm font-medium">johndoe123@gmail.com</span>
            </div>
          </div>

          {/* Floating Social Sidebar (Visible on Desktop) */}
          <div className="hidden lg:flex absolute -right-12 top-1/2 -translate-y-1/2 flex-col gap-1 bg-[#5e62d1] p-3 rounded-xl text-white shadow-xl">
            <a href="#" className="p-2 hover:bg-white/20 rounded-lg transition"><Facebook size={20} /></a>
            <a href="#" className="p-2 hover:bg-white/20 rounded-lg transition"><Twitter size={20} /></a>
            <a href="#" className="p-2 hover:bg-white/20 rounded-lg transition"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;