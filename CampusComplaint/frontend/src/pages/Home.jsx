import { useEffect, useState } from "react";
import axiosInstance from "../api/axoisConfig"; 
import ComplaintCard from "../components/ComplaintCard";

export default function Home() {
  const [complaints, setComplaints] = useState([]);
  const [user, setUser] = useState(null); // current logged-in user

  useEffect(() => {
    fetchComplaints();
    fetchUser();
  }, []);

  // Fetch logged-in user info
  const fetchUser = async () => {
    try {
      const res = await axiosInstance.get("/auth/me"); // create /auth/me to return logged-in user
      setUser(res.data.user);
    } catch (err) {
      console.error("User fetch failed:", err);
    }
  };

  // Fetch all complaints
  const fetchComplaints = async () => {
    try {
      const res = await axiosInstance.get("/complaints");
      setComplaints(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Handle "Same Problem" button
  const handleSameProblem = async (id) => {
    try {
      await axiosInstance.put(`/complaints/${id}/same-problem`);
      fetchComplaints();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to vote");
    }
  };

  // Delete complaint
  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/complaints/${id}`);
      fetchComplaints();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl text-blue-900 font-bold mb-4">Complaints</h1>
      {complaints.length > 0 ? (
        complaints.map((c) => (
          <ComplaintCard
          //jab fetchcomplaints kiya tab state me sab complaints humne
          //  save karliya or vahi se ._id use kar paa rahe hai as key for differentiate each complaints
          //  ...u learned that each data when mapped should have unique key
            key={c._id}
            complaint={c}
            currentUser={user}
            onSameProblem={handleSameProblem}
            onDelete={handleDelete}
            refreshComplaints={fetchComplaints}
          />
        ))
      ) : (
        <p className="text-gray-500">No complaints yet.</p>
      )}
    </div>
  );
}
