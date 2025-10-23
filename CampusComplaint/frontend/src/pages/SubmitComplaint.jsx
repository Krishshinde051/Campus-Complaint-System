import { useForm } from "react-hook-form";
import axiosInstance from "../api/axoisConfig";
import { useNavigate } from "react-router-dom";
export default function SubmitComplaint() {
  const { register, handleSubmit, reset } = useForm();

   const onSubmit = async (data) => {
    try {
      // Prepare form data for file upload
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);

      if (data.evidence && data.evidence[0]) {
        formData.append("file", data.evidence[0]); // match backend req.file
      }

      // POST request to backend
      const res = await axiosInstance.post("/complaints", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true, // required if auth uses cookies
      });

      console.log("Complaint created:", res.data);
      alert("Complaint submitted successfully!");
      reset(); // clear the form
    } catch (err) {
      console.error("Error submitting complaint:", err);
      alert("Failed to submit complaint. Try again.");
    }
  };

  return (
    <div className="flex justify-center items-center mt-10">
      <form 
        onSubmit={handleSubmit(onSubmit)} 
        className="bg-white shadow-lg rounded-xl p-6 w-[400px]"
      >
        <h2 className="text-2xl font-bold text-blue-900 mb-4">Submit Complaint</h2>

        {/* Title */}
        <label className="block mb-2 font-semibold">Title</label>
        <input 
          {...register("title", { required: true })} 
          className="border p-2 w-full rounded mb-4"
          placeholder="Enter complaint title"
        />

        {/* Description */}
        <label className="block mb-2 font-semibold">Description</label>
        <textarea 
          {...register("description", { required: true })} 
          className="border p-2 w-full rounded mb-4"
          placeholder="Enter complaint details"
          rows="4"
        />

        {/* File Upload */}
        <label className="block mb-2 font-semibold">Evidence (optional)</label>
        <input 
          type="file" 
          {...register("evidence")} 
          className="border p-2 w-full rounded mb-4"
        />

        <button 
          type="submit" 
          onClick={() => navigate("/home,")}
          className="bg-blue-900 text-white px-4 py-2 rounded w-full hover:bg-blue-700"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
