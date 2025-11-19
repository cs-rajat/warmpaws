import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Profile() {
  const { user, updateUserProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateUserProfile({ displayName: name, photoURL: photo });
      toast.success("Profile updated");
      setEditing(false);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      <h2 className="text-2xl font-bold">My Profile</h2>
      <div className="mt-4">
        <img src={user?.photoURL || "https://via.placeholder.com/150"} alt="avatar" className="w-28 h-28 rounded-full" />
        <p className="mt-2">Name: {user?.displayName}</p>
        <p>Email: {user?.email}</p>

        {!editing && <button className="btn mt-3" onClick={()=>setEditing(true)}>Update Profile</button>}

        {editing && (
          <form onSubmit={handleUpdate} className="mt-3 space-y-2">
            <input value={name} onChange={e=>setName(e.target.value)} className="input w-full" />
            <input value={photo} onChange={e=>setPhoto(e.target.value)} className="input w-full" />
            <div className="flex gap-2">
              <button className="btn" type="submit">Save</button>
              <button type="button" className="btn btn-ghost" onClick={()=>setEditing(false)}>Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
