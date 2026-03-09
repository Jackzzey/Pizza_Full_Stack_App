import { useState, useEffect } from 'react';

function CreateCohortPage() {
  const [degrees, setDegrees] = useState([]);
  const [error, setError] = useState([]);
  const [formData, setFormData] = useState({ 
    id: "", 
    year: "", 
    degree: ""
  });

  useEffect(() => {
    const fetchDegrees = async () => {
      try {
        const response = await fetch('/api/degree');
        if (!response.ok) {
          throw new Error('Failed to fetch degrees');
        }
        const data = await response.json();

        setDegrees(data);
      } catch (err) {
        console.error('Error fetching degrees:', err);
        setStatus({ success: false, message: 'Failed to load degrees' });
      }
    };

    fetchDegrees();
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
    
    // Validate year is a number
    if (isNaN(formData.year)) {
      setStatus({ success: false, message: "Year must be a number" });
      return;
    }

    const payload = {
      ...formData,
      degree: "http://localhost:8000/api/degree/" + formData.degree + "/",
      year: Number(formData.year)
    }; 
    try {
      const response = await fetch('/api/cohort/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if(!response.ok){
        const errors = await response.json()
        const errorKeys = Object.keys(errors);
        errorKeys.forEach((key)=>{
            const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
          setError(prevError => [...prevError, capitalizedKey + ": " + errors[key]]);
        })
      }else{
      const data = await response.json();
      console.log('Success:', data);
      setFormData({ id: "", year: "", degree: "" });
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <div className="p-6 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-gray-50 dark:bg-gray-700">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Create New Cohort
      </h2>
  
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="">
          {error.map((err, i) => (
            <div className="bg-red-500 rounded-lg p-2 mb-2" key={i}>{err}</div>
          ))}
        </div>
        {/* ID Field */}
        <div>
          <label htmlFor="id" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            ID
          </label>
          <input 
            type="text" 
            name="id" 
            id="id" 
            value={formData.id} 
            onChange={handleChange} 
            required 
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>

        {/* Year Field */}
        <div>
          <label htmlFor="year" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Year
          </label>
          <input 
            type="number" 
            name="year" 
            id="year" 
            value={formData.year} 
            onChange={handleChange} 
            required 
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>

        {/* Degree Field - Dropdown */}
        <div>
          <label htmlFor="degree" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Degree
          </label>
          <select
            name="degree"
            id="degree"
            value={formData.degree}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          >
            <option value="">Select a degree</option>
            {degrees.map((degree) => (
              <option key={degree.shortcode} value={degree.shortcode}>
                {degree.full_name}
              </option>
            ))}
          </select>
        </div>

        {/* Status Message */}
        {status.message && (
          <div className={`p-3 rounded-lg ${
            status.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {status.message}
          </div>
        )}

        {/* Submit Button */}
        <button 
          type="submit"
          className="w-full mt-3 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg shadow hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300"
        >
          Create Cohort
        </button>
      </form>
    </div>
  );
}

export default CreateCohortPage;