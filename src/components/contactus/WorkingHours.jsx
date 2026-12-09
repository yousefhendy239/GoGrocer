//working hours
import React from "react";
import { FiClock } from "react-icons/fi";

const WorkingHours = () => {
  return (
    <div className="mt-8 rounded-2xl bg-surface border border-gray-200 dark:border-[#2C3F2F] p-6">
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
          <span className="text-sm font-semibold text-text-primary">
            9:00 AM - 10:00 PM
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-sm text-gray-600 dark:text-[#C7D3C8]">
            Friday
          </span>
          <span className="text-sm font-semibold text-text-primary">
            Closed
          </span>
        </div>
      </div>
    </div>
  );
};

export default WorkingHours;
