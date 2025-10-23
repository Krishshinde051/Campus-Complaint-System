import { useForm } from "react-hook-form";
import axiosInstance from "../api/axoisConfig";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await axiosInstance.post("/auth/login", data, { withCredentials: true });

      if (res.status === 200) {
        console.log("Login success:", res.data);
        alert("Login successful!");
        navigate("/home"); // ✅ redirect to Home page after login
      }
    } catch (err) {
      console.error("Login failed:", err.response?.data || err);
      alert(err.response?.data?.message || "Invalid email or password.");
    }

    reset();
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-xl p-8 w-[400px]"
      >
        <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">Login</h2>

        {/* Email */}
        <label className="block mb-2 font-semibold">Email</label>
        <input
          type="email"
          {...register("email", { required: true })}
          className="border p-2 w-full rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Enter your email"
        />

        {/* Password */}
        <label className="block mb-2 font-semibold">Password</label>
        <input
          type="password"
          {...register("password", { required: true })}
          className="border p-2 w-full rounded mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Enter your password"
        />

        <button
          type="submit"
          className="bg-blue-900 text-white px-4 py-2 rounded w-full hover:bg-blue-700 transition-all duration-200"
        >
          Login
        </button>

        <p className="text-sm text-center mt-4">
          Don’t have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="text-blue-600 hover:underline font-semibold"
          >
            Create one
          </button>
        </p>
      </form>
    </div>
  );
}
