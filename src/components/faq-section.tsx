'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Tag, Plus, Minus } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';

const faqData = [
  {
    question: "What services does Strievo Agency offer?",
    answer: "Strievo Agency offers a comprehensive range of digital marketing services including Digital Marketing Strategy, Brand Identity Development, Web Development, Content Creation, Social Media Management, and SEO & Analytics. We provide end-to-end solutions to help businesses establish and grow their digital presence.",
    category: "Services",
    featured: true,
    size: "large"
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary depending on scope and complexity. A brand identity project typically takes 4-6 weeks, website development 6-12 weeks, and ongoing digital marketing campaigns run monthly. We provide detailed timelines during our initial consultation and keep you updated throughout the process.",
    category: "Process",
    featured: false,
    size: "medium"
  },
  {
    question: "What makes Strievo Agency different?",
    answer: "We combine data-driven strategies with creative excellence, focusing on measurable results rather than just aesthetics. Our team brings 10+ years of experience, a 98% success rate, and a personalized approach to each client.",
    category: "About",
    featured: true,
    size: "medium"
  },
  {
    question: "Do you provide ongoing support?",
    answer: "Yes, we offer 24/7 support and maintenance services. Our team is always available to address your concerns, make updates, and provide strategic guidance. We believe in building long-term relationships and being there for our clients whenever they need us.",
    category: "Support",
    featured: true,
    size: "small"
  }
];

const categories = ["All", "Services", "Process", "About", "Support"];

const categoryColors = {
  "Services": "bg-blue-100 text-blue-700",
  "Process": "bg-emerald-100 text-emerald-700",
  "About": "bg-purple-100 text-purple-700",
  "Support": "bg-orange-100 text-orange-700"
};

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFAQs = selectedCategory === "All" 
    ? faqData 
    : faqData.filter(faq => faq.category === selectedCategory);

  const getBentoClass = (size: string, featured: boolean) => {
    const baseClass = "bg-white rounded-3xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.02] cursor-pointer";
    
    switch(size) {
      case "large":
        return `${baseClass} lg:col-span-2 lg:row-span-2 ${featured ? 'bg-gradient-to-br from-emerald-50 to-blue-50 border-emerald-200' : ''}`;
      case "medium":
        return `${baseClass} lg:col-span-1 lg:row-span-1 ${featured ? 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200' : ''}`;
      case "small":
        return `${baseClass} lg:col-span-1 lg:row-span-1 ${featured ? 'bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200' : ''}`;
      default:
        return baseClass;
    }
  };

  return (
    <section id="faq" className="py-20 lg:py-24 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16 lg:mb-20">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Frequently Asked <span className="text-emerald-600">Questions</span>
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Everything you need to know about working with Strievo Agency
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filters */}
        <ScrollReveal delay={200}>
          <div className="flex flex-wrap gap-3 justify-center mb-12 lg:mb-16">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full text-sm lg:text-base font-medium transition-all duration-300 flex items-center gap-2 ${
                    selectedCategory === category
                      ? "bg-emerald-600 text-white shadow-lg"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-emerald-300 hover:text-emerald-600"
                  }`}
                >
                  <Tag className="h-4 w-4" />
                  {category}
                </button>
              ))}
            </div>
          </ScrollReveal>

        {/* Results Count */}
        {filteredFAQs.length !== faqData.length && (
          <ScrollReveal delay={300}>
            <div className="max-w-6xl mx-auto mb-8 text-center">
              <p className="text-gray-600 text-lg">
                Showing {filteredFAQs.length} of {faqData.length} FAQs
              </p>
            </div>
          </ScrollReveal>
        )}

        {/* Bento Grid FAQ Items */}
        <div className="max-w-6xl mx-auto">
          {filteredFAQs.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-[200px] lg:auto-rows-[250px]">
              {filteredFAQs.map((faq, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <div 
                    className={getBentoClass(faq.size, faq.featured)}
                    onClick={() => toggleFAQ(index)}
                  >
                    <div className="h-full p-6 lg:p-8 flex flex-col">
                      {/* Category Tag */}
                      <div className="mb-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${categoryColors[faq.category]}`}>
                          {faq.category}
                        </span>
                      </div>

                      {/* Question */}
                      <div className="flex-1">
                        <h3 className={`font-semibold text-gray-900 mb-4 leading-tight ${
                          faq.size === 'large' ? 'text-xl lg:text-2xl' : 
                          faq.size === 'medium' ? 'text-lg lg:text-xl' : 'text-base lg:text-lg'
                        }`}>
                          {faq.question}
                        </h3>

                        {/* Answer (only shown when open) */}
                        <div 
                          className={`overflow-hidden transition-all duration-500 ${
                            openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                          }`}
                        >
                          <div className="pt-4 border-t border-gray-100">
                            <p className={`text-gray-600 leading-relaxed ${
                              faq.size === 'large' ? 'text-base lg:text-lg' : 'text-sm lg:text-base'
                            }`}>
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Toggle Icon */}
                      <div className="flex justify-between items-center mt-4">
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                          {openIndex === index ? (
                            <Minus className="h-4 w-4 text-gray-600" />
                          ) : (
                            <Plus className="h-4 w-4 text-gray-600" />
                          )}
                        </div>
                        {faq.featured && (
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <ScrollReveal>
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">No FAQs found</h3>
                <p className="text-gray-600 text-lg">
                  Try adjusting your search or category filter
                </p>
              </div>
            </ScrollReveal>
          )}
        </div>

        {/* CTA Section */}
        <ScrollReveal delay={800}>
          <div className="mt-16 lg:mt-20">
            <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-3xl p-8 lg:p-12 border border-emerald-100">
              <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                  Still have questions?
                </h3>
                <p className="text-lg text-gray-600 mb-8">
                  We're here to help! Get in touch with our team for personalized answers to your specific questions.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-lg px-8 py-4 lg:px-12 lg:py-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                    Contact Us
                  </button>
                  <a 
                    href="https://wa.me/9121905973?text=Hi%20Strievo%20Agency!%20I%20have%20some%20questions%20about%20your%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                  >
                    <button className="bg-white hover:bg-emerald-50 text-emerald-600 text-lg px-8 py-4 lg:px-12 lg:py-6 rounded-xl font-semibold border-2 border-emerald-600 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 w-full">
                      Schedule a Call
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}