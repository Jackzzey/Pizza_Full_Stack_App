import { useState } from "react";

function GradeCard({ grade }) {
  function getModule() {
    return grade.module.split("module/")[1].replace("/", "");
  }

  function GradeUrl() {
    return "/api/grade/" + grade.id + "/";
  }

  const [formData, setFormData] = useState({
    exam_mark: grade.exam_mark || 0,
    ca_mark: grade.ca_mark || 0,
    module: grade.module || "",
    cohort: grade.cohort || "",
    student: grade.student || ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");
    
    try {
      console.log("Updating grade at:", GradeUrl());
      const response = await fetch(GradeUrl(), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to update grade");
      }

      const data = await response.json();
      console.log("Success:", data);
      setMessage("Grade updated successfully!");
    } catch (error) {
      console.error("Error:", error);
      setMessage("Error updating grade.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-gray-50 dark:bg-gray-700">
      <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
        Module: {getModule()}
      </h2>
      <div className="text-gray-600 dark:text-gray-400">
        <span className="font-semibold">Grade ID:</span> {grade.id}
      </div>
      <div className="text-gray-600 dark:text-gray-400">
        <span className="font-semibold">CA Mark:</span> {grade.ca_mark}
      </div>
      <div className="text-gray-600 dark:text-gray-400">
        <span className="font-semibold">Exam Mark:</span> {grade.exam_mark}
      </div>
      <div className="text-gray-600 dark:text-gray-400">
        <span className="font-semibold">Total Grade:</span> {grade.total_grade}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Exam Mark
          </label>
          <input
            type="number"
            name="exam_mark"
            value={formData.exam_mark}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            CA Mark
          </label>
          <input
            type="number"
            name="ca_mark"
            value={formData.ca_mark}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg shadow-sm hover:bg-blue-700 disabled:opacity-50"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Updating..." : "Update Grade"}
        </button>
      </form>
      {message && <p className="mt-2 text-sm text-center text-green-600">{message}</p>}
    </div>
  );
}

export default GradeCard;
