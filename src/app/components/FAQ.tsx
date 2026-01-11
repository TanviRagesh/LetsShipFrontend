import { motion } from 'motion/react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How fast is the delivery?',
      answer: 'Express Vehicle Delivery offers same-day delivery within Mumbai. Package Delivery typically takes 24-48 hours for nationwide shipping.',
    },
    {
      question: 'What areas do you cover?',
      answer: 'We provide express vehicle delivery throughout Mumbai and nearby areas. Our package delivery service covers all major cities across India.',
    },
    {
      question: 'How can I track my delivery?',
      answer: 'Once your booking is confirmed, you\'ll receive a tracking link via SMS and email. You can track your delivery in real-time through our app or website.',
    },
    {
      question: 'What are the weight limits?',
      answer: 'For package delivery, we handle items up to 50kg. Express vehicle delivery limits depend on the vehicle type chosen - from 2-wheeler (5kg) to mini-truck (500kg).',
    },
    {
      question: 'Is insurance included?',
      answer: 'Yes, all our deliveries include basic insurance coverage. Additional insurance can be purchased for high-value items.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept UPI, credit/debit cards, and cash on delivery. All payments are secure and encrypted for your safety.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl mb-4 text-blue-900">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Got questions? We've got answers
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-blue-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-6 text-gray-600">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}