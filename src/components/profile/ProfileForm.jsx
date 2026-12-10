import React from "react";
import { FiUser, FiCheck } from "react-icons/fi";

const labelClasses =
  "block mb-1.5 text-[11px] font-semibold text-gray-600 dark:text-[#C7D3C8]";

const inputClasses =
  "w-full rounded-xl px-4 py-2.5 text-sm font-semibold " +
  "text-gray-900 dark:text-white " +
  "bg-gray-50 dark:bg-[#0F1A12] " +
  "border border-gray-300 dark:border-[#2C3F2F] " +
  "placeholder-gray-400 dark:placeholder-[#6F8171] " +
  "focus:outline-none focus:ring-2 focus:ring-[#F37A3F] focus:border-transparent transition";

const ProfileForm = ({ form, saved, handleChange, handleSave }) => {
  return (
    <form
      onSubmit={handleSave}
      className="mt-8 rounded-3xl border border-gray-200 dark:border-[#2C3F2F] bg-white dark:bg-[#1A2B1F] p-5 sm:p-6 shadow-md dark:shadow-lg transition-colors duration-300"
    >
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-[#2C3F2F]">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-[#243A2A]">
          <FiUser className="h-4 w-4 text-green-700 dark:text-[#9FD3A8]" />
        </div>
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white">
            Personal information
          </h2>
          <p className="text-[11px] text-gray-600 dark:text-[#C7D3C8]">
            These details are used for your account and order updates.
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4">
        <div>
          <label htmlFor="firstName" className={labelClasses}>
            First name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            value={form.firstName}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="lastName" className={labelClasses}>
            Last name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            value={form.lastName}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClasses}>
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="address" className={labelClasses}>
            Address
          </label>
          <textarea
            id="address"
            name="address"
            rows="3"
            required
            value={form.address}
            onChange={handleChange}
            className={`${inputClasses} resize-none`}
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-end gap-4">
        {saved && (
          <span
            role="status"
            className="text-xs text-green-700 dark:text-[#9FD3A8]"
          >
            Changes saved
          </span>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-[#F37A3F] hover:bg-[#E56A2F] active:scale-[0.98] px-5 py-2.5 text-xs font-bold text-white transition focus:outline-none focus:ring-2 focus:ring-[#F37A3F] focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-[#1A2B1F]"
        >
          Save changes
          <FiCheck className="h-3.5 w-3.5" />
        </button>
      </div>
    </form>
  );
};

export default ProfileForm;
