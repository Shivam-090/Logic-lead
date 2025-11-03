import React, { useState } from "react";

const faqs = [
  {
    question: "What is LogicLead FASTag?",
    answer:
      "LogicLead is an online platform that allows you to recharge and manage your FASTag easily and securely.",
  },
  {
    question: "How can I recharge my FASTag?",
    answer:
      "Simply enter your vehicle number, select your bank, and complete the payment using UPI, debit card, or net banking.",
  },
  {
    question: "Is my payment information safe?",
    answer:
      "Yes! We use bank-grade encryption and secure payment gateways to keep your data fully protected.",
  },
  {
    question: "Do I need to register before using?",
    answer:
      "No registration is required for a one-time recharge, but you can create an account to track history and offers.",
  },
  {
    question: "What if my recharge fails?",
    answer:
      "If your recharge fails, the deducted amount will be automatically refunded to your source account within 3-5 working days.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-6">
       
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-600 text-center mb-12">
          Have doubts? We've got answers to the most common questions.
        </p>

       
        <div className="space-y-6">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
            >
              <button
                className="flex justify-between w-full text-left text-gray-800 font-medium"
                onClick={() => toggleFAQ(index)}
              >
                {item.question}
                <span className="text-indigo-600 text-xl">
                  {activeIndex === index ? "-" : "+"}
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  activeIndex === index ? "max-h-40 mt-3" : "max-h-0"
                }`}
              >
                <p className="text-gray-600">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
