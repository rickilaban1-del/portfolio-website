import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'training', label: 'Training' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const education = [
    {
      degree: 'Master of Business Administration (Marketing)',
      school: 'Lalmatia Govt. Mohila College, Dhaka',
      period: '2021',
      details: 'CGPA: 2.8'
    },
    {
      degree: 'Bachelor of Business Administration (Marketing)',
      school: 'Lalmatia Govt. Mohila College, Dhaka',
      period: '2020',
      details: 'GPA: 2.66/4.0'
    },
    {
      degree: 'Higher Secondary Certificate (Commerce)',
      school: 'Dhaka Commerce College, Dhaka',
      period: '2016',
      details: 'GPA: 5.0/5.0'
    },
    {
      degree: 'Secondary School Certificate (Commerce)',
      school: 'Monipur High School & College, Dhaka',
      period: '2014',
      details: 'GPA: 5.0/5.0'
    }
  ];

  const skills = [
    'Social Media Management (Facebook, YouTube, Pinterest)',
    'Lead Generation',
    'Data Entry',
    'MS Excel Proficiency',
    'Communication Skills'
  ];

  const training = [
    {
      name: 'Digital Marketing',
      provider: 'Lead IT, Dhaka',
      year: '2025'
    }
  ];

  const projects = [
    {
      title: 'Sample Marketing Campaign',
      desc: 'An integrated digital campaign strategy for a retail brand.',
      link: '#'
    },
    {
      title: 'Social Media Growth Analysis',
      desc: 'A data-driven analysis of engagement trends across platforms.',
      link: '#'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 text-gray-900">
      {/* Navbar */}
      <header className="fixed w-full z-40">
        <nav className="backdrop-blur bg-white/80 border-b border-gray-200 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
            <div className="font-bold text-lg text-indigo-700">Farjana Akter Riha</div>
            <div className="hidden md:flex gap-6">
              {navLinks.map(n => <a key={n.id} href={`#${n.id}`} className="hover:text-pink-600 transition">{n.label}</a>)}
            </div>
            <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
          {menuOpen && <div className="md:hidden px-4 pb-4 space-y-2 bg-white shadow">{navLinks.map(n => <a key={n.id} href={`#${n.id}`} className="block" onClick={() => setMenuOpen(false)}>{n.label}</a>)}</div>}
        </nav>
      </header>

      <main className="pt-20">
        {/* Hero */}
        <section id="home" className="min-h-[70vh] flex items-center bg-gradient-to-r from-indigo-100 via-pink-100 to-yellow-50">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="text-5xl font-extrabold text-indigo-800">Farjana Akter Riha</motion.h1>
            <p className="mt-4 text-xl text-gray-700">MBA in Marketing | Aspiring Marketing Professional</p>
            <div className="mt-6 flex justify-center gap-4">
              <a href="#contact" className="px-6 py-3 rounded-md bg-pink-600 text-white shadow hover:brightness-90">Hire Me</a>
              <a href="#" className="px-6 py-3 rounded-md border border-indigo-300 hover:bg-indigo-50">Download CV</a>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-indigo-700">About Me</h2>
            <p className="mt-6 text-gray-700 leading-relaxed">A Marketing major with analytical and problem-solving skills, strong communication abilities, and a passion for collaboration. I aim to contribute to organizations that value growth and innovation while pursuing career development and personal growth.</p>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="py-16 bg-gradient-to-r from-indigo-50 via-white to-pink-50">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-pink-600">Education</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {education.map(ed => (
                <div key={ed.degree} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                  <div className="font-semibold text-indigo-700">{ed.degree}</div>
                  <div className="text-sm text-gray-500">{ed.school} | {ed.period}</div>
                  <p className="mt-2 text-gray-700 text-sm">{ed.details}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-indigo-700">Skills</h2>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skills.map(s => <li key={s} className="bg-gradient-to-r from-pink-100 to-indigo-100 p-4 rounded-lg shadow-md text-gray-800 font-medium">{s}</li>)}
            </ul>
          </div>
        </section>

        {/* Training */}
        <section id="training" className="py-16 bg-gradient-to-r from-pink-50 via-white to-indigo-50">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-pink-600">Training</h2>
            <div className="mt-8 space-y-4">
              {training.map(t => (
                <div key={t.name} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                  <div className="font-semibold text-indigo-700">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.provider} | {t.year}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-indigo-700">Projects</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(p => (
                <div key={p.title} className="bg-gradient-to-br from-indigo-50 to-pink-50 p-6 rounded-xl shadow hover:shadow-xl transition">
                  <div className="font-semibold text-pink-700">{p.title}</div>
                  <p className="mt-2 text-gray-700 text-sm">{p.desc}</p>
                  <a href={p.link} className="mt-4 inline-block px-4 py-2 rounded-md bg-indigo-600 text-white text-sm hover:brightness-90">View Demo</a>
                </div>
              ))}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl border-dashed border-2 border-gray-300 flex items-center justify-center text-gray-500">
                <span>Upload Your Project Demo Here</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 bg-gradient-to-r from-indigo-50 via-white to-pink-50">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-pink-600">Contact</h2>
            <p className="mt-4 text-gray-700">Feel free to reach out for opportunities or collaborations.</p>
            <div className="mt-6 space-y-2 text-gray-700">
              <div>Email: <a href="mailto:Furjanariha98@gmail.com" className="text-indigo-600">Furjanariha98@gmail.com</a></div>
              <div>Phone: +8801857935748</div>
              <div>Address: 55/5 North Pirerbag, Mirpur-2, Dhaka-1216</div>
              <div>LinkedIn: <a href="#" className="text-indigo-600">linkedin.com/in/farjana-riha</a></div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-sm bg-gradient-to-r from-pink-100 to-indigo-100 text-gray-700">© {new Date().getFullYear()} Farjana Akter Riha. All rights reserved.</footer>
      </main>

      <style>{`html { scroll-behavior: smooth; }`}</style>
    </div>
  );
}
