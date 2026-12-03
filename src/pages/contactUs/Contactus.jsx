import React, { useState } from "react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiChevronDown,
  FiHeadphones,
  FiClock,
  FiChevronRight,
} from "react-icons/fi";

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

const Contactus = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const contactInfo = [
    {
      icon: FiMail,
      label: "Email",
      value: "support@gogrocer.com",
    },
    {
      icon: FiPhone,
      label: "Phone",
      value: "+1 555 014 2026",
    },
    {
      icon: FiMapPin,
      label: "Store Address",
      value: "24 Market Lane, Greenfield",
    },
    {
      icon: FiClock,
      label: "Working Hours",
      value: "9:00 AM - 10:00 PM",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A140E] text-gray-900 dark:text-white transition-colors duration-300">
      <section className="min-h-screen py-12 px-4 flex items-center justify-center">
        <div className="max-w-3xl w-full">
          {/* Main Contact Card */}
          <div className="rounded-2xl bg-white dark:bg-[#1A2B1F] border border-gray-200 dark:border-[#2C3F2F] shadow-md dark:shadow-lg p-6 sm:p-8 transition-colors duration-300">
            {/* Card Header */}
            <div className="flex items-start gap-4 mb-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-[#243A2A]">
                <FiMail className="h-6 w-6 text-green-700 dark:text-[#9FD3A8]" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-[#F3EFE0]">
                  Contact us
                </h1>
                <p className="mt-1 text-sm text-gray-600 dark:text-[#C7D3C8]">
                  Have a question or need help with your order? Send us a
                  message.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mt-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-[#F3EFE0] mb-5">
                Contact Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {contactInfo.slice(0, 3).map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl bg-gray-50 dark:bg-[#222D23] border border-gray-200 dark:border-[#384939] px-4 py-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-[#588157]">
                      <Icon className="h-5 w-5 text-green-700 dark:text-white" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-gray-600 dark:text-[#C7D3C8]">
                        {label}
                      </p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white break-words">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Customer Support */}
            <div className="mt-8 rounded-2xl bg-gray-50 dark:bg-[#1A2B1F] border border-gray-200 dark:border-[#2C3F2F] p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-[#243A2A]">
                    <FiHeadphones className="h-6 w-6 text-green-700 dark:text-[#9FD3A8]" />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-gray-900 dark:text-[#F3EFE0]">
                      Need Help?
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-[#C7D3C8]">
                      Our support team is ready to help you.
                    </p>
                  </div>
                </div>

                <a
                  href="mailto:support@gogrocer.com"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F3A83B] hover:bg-[#E09628] px-6 py-3 text-sm font-bold text-white transition"
                >
                  Contact Support
                  <FiChevronRight />
                </a>
              </div>
            </div>
            {/* Working Hours */}
            <div className="mt-8 rounded-2xl bg-white dark:bg-[#1A2B1F] border border-gray-200 dark:border-[#2C3F2F] p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 dark:bg-[#243A2A]">
                  <FiClock className="h-5 w-5 text-green-700 dark:text-[#9FD3A8]" />
                </div>

                <h2 className="text-xl font-bold text-gray-900 dark:text-[#F3EFE0]">
                  Working Hours
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between border-b border-gray-200 dark:border-[#384939] pb-3">
                  <span className="text-sm text-gray-600 dark:text-[#C7D3C8]">
                    Saturday - Thursday
                  </span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    9:00 AM - 10:00 PM
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-[#C7D3C8]">
                    Friday
                  </span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    Closed
                  </span>
                </div>
              </div>
            </div>

            {/* Frequently Asked Questions */}
            <div className="mt-8 rounded-2xl bg-white dark:bg-[#1A2B1F] border border-gray-200 dark:border-[#2C3F2F] p-6">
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
                      onClick={() =>
                        setOpenFAQ(openFAQ === index ? null : index)
                      }
                      className="w-full flex items-center justify-between gap-4 p-4 text-left"
                    >
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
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
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contactus;
