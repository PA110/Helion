import React from 'react';
import { Upload, FileText, CheckCircle, Lock } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="py-6 px-8 flex justify-between items-center bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">ResumeTailor AI</h1>
        <nav className="space-x-6">
          <a href="#features" className="hover:text-blue-600">Features</a>
          <a href="#pricing" className="hover:text-blue-600">Pricing</a>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">Get Started</button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-8 text-center max-w-4xl mx-auto">
        <h2 className="text-5xl font-extrabold mb-6">Land Your Dream Job with <span className="text-blue-600">AI-Powered</span> Precision</h2>
        <p className="text-xl text-gray-600 mb-10">
          Upload your résumé once. We'll automatically tailor it and generate a custom cover letter for every job you apply to. ATS-optimized, human-quality, and impact-driven.
        </p>
        <div className="flex justify-center space-x-4">
          <button className="bg-blue-600 text-white text-lg px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">Upload Your Résumé</button>
          <button className="border border-gray-300 text-lg px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">See Examples</button>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-white px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <FeatureCard 
            icon={<Upload className="w-8 h-8 text-blue-500" />}
            title="Upload Once"
            description="Securely store your master resume. We handle the parsing and structuring."
          />
          <FeatureCard 
            icon={<FileText className="w-8 h-8 text-green-500" />}
            title="Tailored for Every Job"
            description="Our AI optimizes bullet points using quantified impact statements for each specific JD."
          />
          <FeatureCard 
            icon={<CheckCircle className="w-8 h-8 text-purple-500" />}
            title="ATS Optimized"
            description="Strategically placed keywords ensure you pass through automated filters with ease."
          />
          <FeatureCard 
            icon={<Lock className="w-8 h-8 text-red-500" />}
            title="Privacy First"
            description="Complete ownership of your data with end-to-end encryption and deletion options."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-gray-200 text-center text-gray-500">
        <p>&copy; 2024 ResumeTailor AI. Built with love for job seekers.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-xl border border-gray-100 hover:shadow-lg transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
