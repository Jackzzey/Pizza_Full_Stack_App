import { useState, useEffect } from 'react';


function CreateModule() {
  const [cohorts, setCohorts] = useState([]);
  const [error, setError] = useState([]);
  const [status, setStatus] = useState({ success: false, message: '' });
  const [formData, setFormData] = useState({
    code: "",
    full_name: "",
    delivered_to: [],
    ca_split: "",
  });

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


    const payload = {
      ...formData,
      delivered_to: formData.delivered_to.map(id => `http://localhost:8000/api/cohort/${id}/`),
      ca_split: Number(formData.ca_split)
    };

    console.log(payload)
    try {
      const response = await fetch('/api/module/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      console.log(response)
      if (!response.ok) {
        const errors = await response.json()
        const errorKeys = Object.keys(errors);
        errorKeys.forEach((key) => {
          const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
          setError(prevError => [...prevError, capitalizedKey + ": " + errors[key]]);
        })
      } else {
        const data = await response.json();

        console.log('Success:', data);
        setFormData({ code: "", full_name: "", delivered_to: [], ca_split: "" });
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <div className="p-6 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-gray-50 dark:bg-gray-700">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Create New Module
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="">
          {error.map((err, i) => (
            <div className="bg-red-500 rounded-lg p-2 mb-2" key={i}>{err}</div>
          ))}
        </div>
        {/* Code Field */}
        <div>
          <label htmlFor="code" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Code
          </label>
          <input
            type="text"
            name="code"
            id="code"
            value={formData.code}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>

        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Name
          </label>
          <input
            type="text"
            name="full_name"
            id="full_name"
            value={formData.full_name}
            onChange={handleChange}
            required
            className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>

        {/* Delivered To */}
        <div>
          <label htmlFor="delivered_to" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Delivered To
          </label>
          <div className="mt-2 space-y-2">
            {cohorts.map((cohort) => (
              <label key={cohort.id} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  value={cohort.id}
                  checked={formData.delivered_to.includes(cohort.id)}
                  onChange={(e) => {
                    setFormData(prev => {
                      const deliveredTo = [...prev.delivered_to];
                      if (e.target.checked) {
                        deliveredTo.push(cohort.id);
                      } else {
                        const index = deliveredTo.indexOf(cohort.id);
                        if (index > -1) {
                          deliveredTo.splice(index, 1);
                        }
                      }
                      return { 
                        ...prev, 
                        delivered_to: deliveredTo 
                      };
                    });
                  }}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">{cohort.name}</span>
              </label>
            ))}
          </div>
        </div>

        <label htmlFor="ca_split" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          CA Split
        </label>
        <input
          type="number"
          name="ca_split"
          id="ca_split"
          value={formData.ca_split}
          onChange={handleChange}
          required
          className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-gray-100"
        />
        <button
          type="submit"
          className="w-full mt-3 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg shadow hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300"
        >
          Create Module
        </button>
      </form >
    </div >
  );
}

export default CreateModule;