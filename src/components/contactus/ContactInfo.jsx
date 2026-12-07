//contact Info//
import React from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const ContactInfo = () => {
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
  ];

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold text-gray-900 dark:text-[#F3EFE0] mb-5">
        Contact Information
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {contactInfo.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-xl bg-surface-muted border border-gray-200 dark:border-[#384939] px-4 py-4"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-[#588157]">
              <Icon className="h-5 w-5 text-green-700 dark:text-white" />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-gray-600 dark:text-[#C7D3C8]">
                {label}
              </p>

              <p className="text-sm font-semibold text-text-primary break-words">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactInfo;
