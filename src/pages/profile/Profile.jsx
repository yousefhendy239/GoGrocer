import React, { useState } from "react";

import ProfileHeader from "../../components/profile/ProfileHeader";
import ProfileForm from "../../components/profile/ProfileForm";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
};

const Profile = () => {
  const [form, setForm] = useState(initialForm);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (saved) setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!form.firstName.trim()) {
      alert("First name is required");
      return;
    }

    if (!form.lastName.trim()) {
      alert("Last name is required");
      return;
    }

    if (!form.email.trim()) {
      alert("Email is required");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Please enter a valid email address");
      return;
    }

    if (!form.phone.trim()) {
      alert("Phone number is required");
      return;
    }

    if (!/^[0-9]{11}$/.test(form.phone)) {
      alert("Please enter a valid 11-digit phone number");
      return;
    }

    if (!form.address.trim()) {
      alert("Address is required");
      return;
    }

    // TODO: replace with a real API call
    setSaved(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0A140E] text-gray-900 dark:text-white transition-colors duration-300">
      <main className="flex-1 px-4 py-12">
        <div className="mx-auto w-full max-w-[600px]">
          <ProfileHeader />

          <ProfileForm
            form={form}
            saved={saved}
            handleChange={handleChange}
            handleSave={handleSave}
          />
        </div>
      </main>
    </div>
  );
};

export default Profile;
