//support//
import React from "react";
import { FiHeadphones, FiChevronRight } from "react-icons/fi";

const CustomerSupport = () => {
  return (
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
  );
};

export default CustomerSupport;
