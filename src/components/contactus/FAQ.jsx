//questions//
import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const faqItems = [
  {
    question: "How can I track my order?",
    answer:
      "You can track your order from your account by visiting the My Orders section.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "You can check the available payment methods during checkout.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Delivery time depends on your location and will be displayed during checkout.",
  },
  {
    question: "Can I cancel my order?",
    answer:
      "You can contact our support team for assistance with order cancellation.",
  },
];

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  return (
    <div className="mt-8 rounded-2xl bg-surface border border-gray-200 dark:border-[#2C3F2F] p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-[#F3EFE0] mb-5">
        Frequently Asked Questions
      </h2>

      <div className="space-y-3">
        {faqItems.map((item, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-200 dark:border-[#384939] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              className="w-full flex items-center justify-between gap-4 p-4 text-left"
            >
              <span className="text-sm font-semibold text-text-primary">
                {item.question}
              </span>

              <FiChevronDown
                className={`shrink-0 transition-transform ${
                  openFAQ === index ? "rotate-180" : ""
                }`}
              />
            </button>

            {openFAQ === index && (
              <p className="px-4 pb-4 text-sm text-gray-600 dark:text-[#C7D3C8]">
                {item.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
