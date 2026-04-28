import React from 'react';
import MyCard from '../components/MyCard';
import Section2 from '../components/Section2';
import Section3 from '../components/Section3';
import Section4 from '../components/Section4';
import Section5 from '../components/Section5';

export default function Home() {
  return (
    <div className="text-white bg-[#050522] font-sans">
      <div className="min-h-screen flex flex-col">
        <MyCard />
        <Section2 />
      </div>

      <Section3 />
      <Section4 />
      <Section5 />
    </div>
  );
}
