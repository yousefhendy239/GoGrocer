//card header
import React from "react";
import { FiMail } from "react-icons/fi";

const ContactHeader = () => {
  return (
    <div className="flex items-start gap-4 mb-8">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-[#243A2A]">
        <FiMail className="h-6 w-6 text-green-700 dark:text-[#9FD3A8]" />
      </div>

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-[#F3EFE0]">
          Contact us
        </h1>

        <p className="mt-1 text-sm text-gray-600 dark:text-[#C7D3C8]">
          Have a question or need help with your order? Send us a message.
        </p>
      </div>
    </div>
  );
};

export default ContactHeader;
