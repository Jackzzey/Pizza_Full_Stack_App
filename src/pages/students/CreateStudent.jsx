import { useState,useEffect } from "react";

function CreateStudent(){
  const [cohorts, setCohorts] = useState([]);
  const [formData, setFormData] = useState({ 
      student_id: "",  
      first_name: "", 
      last_name: "",
      cohort: "",
    });
    function CreateCohort(cohort){
      return "http://localhost:8000/api/cohort/" + cohort + "/"
    }

    useEffect(() => {
        const fetchCohorts = async () => {
          try {
            const response = await fetch('/api/cohort');
            if (!response.ok) {
              throw new Error('Failed to fetch cohorts');
            }
            const data = await response.json();
    
            setCohorts(data);
          } catch (err) {
            console.error('Error fetching cohorts:', err);
            setStatus({ success: false, message: 'Failed to load cohorts' });
          }
        };
    
        fetchCohorts();
      }, []);

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      console.log(JSON.stringify(formData)  )
      await fetch('/api/student/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      .then(resp => {
        console.log(resp)
        if (!resp.ok) {
          throw new Error('Network response was not ok');
        }
        return resp.json();
      })
      .then(data => {
        console.log('Success:', data);
        // Clear form after successful submission
        setFormData({ student_id: "", first_name: "", last_name: "", cohort: "" });
      })
      .catch(error => {
        console.error('Error:', error);
      });
    };

  return (
    <div className="p-6 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-gray-50 dark:bg-gray-700">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Create New Student
      </h2>
  
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name Field */}
        <div>
          <label 
            htmlFor="student_id" 
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            ID
          </label>
          <input 
            type="text" 
            name="student_id" 
            id="student_id" 
            value={formData.student_id} 
            onChange={handleChange} 
            required 
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>
  
        <div>
          <label 
            htmlFor="first_name" 
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            first_name
          </label>
          <input 
            type="text" 
            name="first_name" 
            id="first_name" 
            value={formData.first_name} 
            onChange={handleChange} 
            required 
            maxLength="10"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>
        <div>
          <label 
            htmlFor="last_name" 
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            last_name
          </label>
          <input 
            type="text" 
            name="last_name" 
            id="last_name" 
            value={formData.last_name} 
            onChange={handleChange} 
            required 
            maxLength="10"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>
        {/* cohort Field - Dropdown */}
        <div>
          <label htmlFor="cohort" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Select cohort
          </label>
          <select
            name="cohort"
            id="cohort"
            value={formData.cohort}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          >
            <option value="">Select a cohort</option>
            {cohorts.map((cohort,i) => (
              <option key={i} value={CreateCohort(cohort.id)}>
                {cohort.name}
              </option>
            ))}
          </select>
        </div>
  
        {/* Submit Button */}
        <button 
          type="submit"
          className="w-full mt-3 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg shadow hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300"
        >
          Create Degree
        </button>
      </form>
    </div>
  );
}

export default CreateStudent;