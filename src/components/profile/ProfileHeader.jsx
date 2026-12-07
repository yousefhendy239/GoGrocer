import React from "react";

const ProfileHeader = () => {
  return (
    <>
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-[#6F8171]">
        My account
      </p>

      <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-bold leading-tight text-gray-900 dark:text-[#F3EFE0]">
        Your <span className="text-[#F37A3F]">profile.</span>
      </h1>

      <p className="mt-3 text-xs text-gray-600 dark:text-[#C7D3C8]">
        Keep your personal and delivery details up to date.
      </p>
    </>
  );
};

export default ProfileHeader;
