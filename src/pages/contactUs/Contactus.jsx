import React from "react";

import ContactHeader from "../../components/contactus/ContactHeader";
import ContactInfo from "../../components/contactus/ContactInfo";
import CustomerSupport from "../../components/contactus/CustomerSupport";
import WorkingHours from "../../components/contactus/WorkingHours";
import FAQ from "../../components/contactus/FAQ";

const Contactus = () => {
  return (
    <div className="min-h-screen bg-background text-gray-900 dark:text-white transition-colors duration-300">
      <section className="min-h-screen py-12 px-4 flex items-center justify-center">
        <div className="max-w-3xl w-full">
          <div className="rounded-2xl bg-surface border border-gray-200 dark:border-[#2C3F2F] shadow-md dark:shadow-lg p-6 sm:p-8 transition-colors duration-300">
            <ContactHeader />

            <ContactInfo />

            <CustomerSupport />

            <WorkingHours />

            <FAQ />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contactus;
