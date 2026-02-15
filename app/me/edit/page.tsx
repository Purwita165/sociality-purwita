"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function EditProfilePage() {

  // state
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");

  const [avatarFile, setAvatarFile] = useState<File | null>(null);


  // ambil profile
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/me");

      const user = res.data;

      setName(user.name || "");
      setUsername(user.username || "");
      setPhone(user.phone || "");
      setBio(user.bio || "");

    } catch (err) {
      console.error(err);
      setMessage("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };


  // save profile
  const handleSave = async () => {

    try {

      setSaving(true);
      setMessage("");

      const formData = new FormData();

      formData.append("name", name);
      formData.append("username", username);
      formData.append("phone", phone);
      formData.append("bio", bio);

      if (avatarFile) {
        formData.append("avatar", avatarFile);
      }

      await api.patch("/me", formData);

      setMessage("Profile updated successfully");

    } catch (err) {

      console.error(err);
      setMessage("Failed to update profile");

    } finally {

      setSaving(false);

    }
  };


  if (loading) {
    return (
      <div className="p-8 text-white">
        Loading profile...
      </div>
    );
  }


  return (
    <div className="max-w-md mx-auto mt-10 bg-[#111] p-6 rounded-lg text-white">

      <h1 className="text-xl font-bold mb-6">
        Edit Profile
      </h1>


      {/* Name */}
      <div className="mb-4">
        <label className="block mb-1">
          Name
        </label>

        <input
          className="w-full p-2 bg-[#222] rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>


      {/* Username */}
      <div className="mb-4">
        <label className="block mb-1">
          Username
        </label>

        <input
          className="w-full p-2 bg-[#222] rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>


      {/* Phone */}
      <div className="mb-4">
        <label className="block mb-1">
          Phone
        </label>

        <input
          className="w-full p-2 bg-[#222] rounded"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>


      {/* Bio */}
      <div className="mb-4">
        <label className="block mb-1">
          Bio
        </label>

        <textarea
          className="w-full p-2 bg-[#222] rounded"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
      </div>


      {/* Avatar */}
      <div className="mb-4">

        <label className="block mb-1">
          Avatar
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            if (e.target.files?.[0]) {
              setAvatarFile(e.target.files[0]);
            }
          }}
        />

      </div>


      {/* Save button */}
      <button
        onClick={handleSave}
        disabled={saving}
        className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
      >
        {saving ? "Saving..." : "Save"}
      </button>


      {/* Message */}
      {message && (
        <div className="mt-4 text-green-400">
          {message}
        </div>
      )}

    </div>
  );

}