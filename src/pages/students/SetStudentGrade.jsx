import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function SetStudentGrade(){
  const [loading, setLoading] = useState(true);
  const [students, setstudents] = useState([]);
  const [formData, setFormData] = useState({ 
        student: "",  
      });
      
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const student = formData.student;
    console.log(student);
    navigate(`/grade/${student}`);
  };
  
    

  useEffect(()=>{
    document.title = "All student"
    const fetchData = async()=>{
      const response = await fetch('/api/student/')
      const data = await response.json()
      setstudents(data)
      setLoading(false)
    }
    fetchData()
  },[])

  return (
    <div className="p-6 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-gray-50 dark:bg-gray-700">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Set Student Grade
      </h2>
  
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Students Field */}
        <div>
          <label htmlFor="student" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Select student
          </label>
          <select
            name="student"
            id="student"
            value={formData.student}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          >
            <option value="">Select a student</option>
            {students.map((student,i) => (
              <option key={i} value={student.student_id}>
                {student.first_name} {student.last_name} {student.student_id}
              </option>
            ))}
          </select>
        </div>
  
        {/* Submit Button */}
        <button 
          type="submit"
          className="w-full mt-3 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg shadow hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300"
        >
          Set students grades
        </button>
      </form>
    </div>
  );
}

export default SetStudentGrade;