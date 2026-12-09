import React from "react";
import {
  FiX,
  FiUser,
  FiMail,
  FiCalendar,
  FiShield,
  FiHash,
} from "react-icons/fi";

const GitSingleUser = ({ user, onClose }) => {
  if (!user) return null;

  const details = [
    { label: "Full Name", value: user.firstName, icon: FiUser },
    { label: "Email Address", value: user.email, icon: FiMail },
    { label: "Phone No.", value: user.phone, icon: FiMail },
    { label: "Registration Date", value: user.createdAt, icon: FiCalendar },
    { label: "Account Role", value: user.role, icon: FiShield },
    { label: "User ID", value: user._id, icon: FiHash },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-surface shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-5">
          <div>
            <h2 className="text-xl font-bold text-text-primary">
              User Details
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              View user account information.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-text-secondary hover:bg-surface-muted"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* User Profile */}
        <div className="flex flex-col items-center border-b border-border p-6">
          <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-section-bg text-brand-primary">
            <FiUser size={36} />
          </div>

          <h3 className="text-xl font-bold text-text-primary">{user.name}</h3>

          <span className="mt-2 rounded-full bg-green-100 px-4 py-1 text-xs font-bold text-green-700">
            {user.role}
          </span>
        </div>

        {/* Details */}
        <div className="space-y-5 p-6">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-section-bg text-brand-primary">
                  <Icon size={19} />
                </div>

                <div>
                  <p className="text-xs text-text-secondary">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold text-text-primary">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="border-t border-border p-5">
          <button
            onClick={onClose}
            className="w-full rounded-xl bg-brand-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-secondary"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default GitSingleUser;
