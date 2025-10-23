import { useForm } from "react-hook-form";
import axiosInstance from "../api/axoisConfig";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await axiosInstance.post(
        "/auth/register",
        {
          name: data.name,
          email: data.email,
          password: data.password,
        },
        { withCredentials: true }
      );

      if (res.status === 201) {
        console.log("Registration success:", res.data);
        alert("Registration successful!");
        navigate("/login"); // redirect to login after successful register
      }
    } catch (err) {
      console.error("Registration failed:", err.response?.data || err);
      alert(err.response?.data?.message || "Something went wrong. Try again.");
    }

    reset();
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-xl p-8 w-[400px]"
      >
        <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">
          Register
        </h2>
        {/* Name */}
        <label className="block mb-2 font-semibold">Name</label>
        <input
          {...register("name", { required: true })}
          className="border p-2 w-full rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Enter your name"
        />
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
          className="border p-2 w-full rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Enter a password"
        />
        {/* Confirm Password */}
        <label className="block mb-2 font-semibold">Confirm Password</label>
        <input
          type="password"
          {...register("confirmPassword", { required: true })}
          className="border p-2 w-full rounded mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Confirm your password"
        />
        <button
          type="submit"
          className="bg-blue-900 text-white px-4 py-2 rounded w-full hover:bg-blue-700 transition-all duration-200"
        >
          Register
        </button>
        <p className="text-center mt-4">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-blue-600 hover:underline font-semibold"
          >
            Login
          </button>
        </p>
        
      </form>
    </div>
  );
}
