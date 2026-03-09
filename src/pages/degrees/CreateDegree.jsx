import { useState } from 'react';

function CreateDegreePage() {
  const [formData, setFormData] = useState({ 
    full_name: "", 
    shortcode: "" 
  });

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
    await fetch('/api/degree/', {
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
      setFormData({ full_name: "", shortcode: "" });
    })
    .catch(error => {
      console.error('Error:', error);
    });
  };

 

  return (
    <div className="p-6 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-gray-50 dark:bg-gray-700">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Create New Degree
      </h2>
  
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name Field */}
        <div>
          <label 
            htmlFor="full_name" 
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Full Name
          </label>
          <input 
            type="text" 
            name="full_name" 
            id="full_name" 
            value={formData.full_name} 
            onChange={handleChange} 
            required 
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>
  
        {/* Shortcode Field */}
        <div>
          <label 
            htmlFor="shortcode" 
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Shortcode
          </label>
          <input 
            type="text" 
            name="shortcode" 
            id="shortcode" 
            value={formData.shortcode} 
            onChange={handleChange} 
            required 
            maxLength="10"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          />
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

export default CreateDegreePage;