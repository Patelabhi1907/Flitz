"use client";

import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const ContactInfo = () => {
  const info = [
    {
      title: "Our Address",
      content: "B-608, WTT, Ahmedabad, Gujarat-380051",
      icon: <MapPin className="w-6 h-6 text-[#1A1A1A]" />
    },
    {
      title: "Phone",
      content: "+91 98268 35263",
      icon: <Phone className="w-6 h-6 text-[#1A1A1A]" />
    },
    {
      title: "Email",
      content: "info12@flitzinteractive.com",
      icon: <Mail className="w-6 h-6 text-[#1A1A1A]" />
    }
  ];

  return (
    <section className="w-full bg-white py-12 px-6">
      <div className="max-w-360 mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {info.map((item, index) => (
          <div key={index} className="bg-[#F8F9FB] p-10 rounded-4xl border border-gray-100 shadow-sm flex flex-col items-start space-y-6">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50">
              {item.icon}
            </div>
            <div className="w-full border-t border-gray-200 border-dashed pt-6">
              <h3 className="text-xl font-[550] text-[#1A1A1A] mb-4">{item.title}</h3>
              <p className="text-[#1A1A1A] font-[550] leading-relaxed">{item.content}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ContactInfo;