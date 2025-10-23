import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axoisConfig";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    const logoutUser = async () => {
      try {
        // Call your logout endpoint (if backend supports it)
        await axiosInstance.post("/auth/logout", {}, { withCredentials: true });
        alert("You have been logged out successfully!");
      } catch (err) {
        console.error("Logout failed:", err.response?.data || err);
        alert(err.response?.data?.message || "You have been logged out successfullyyyyyyyyyy!");
      } finally {
        navigate("/login"); // Redirect to login after logout
      }
    };

    logoutUser();
  }, [navigate]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-[400px] text-center">
        <h2 className="text-2xl font-bold text-blue-900 mb-4">Logging Out...</h2>
        <p className="text-gray-600">Please wait while we log you out securely.</p>
      </div>
    </div>
  );
}
