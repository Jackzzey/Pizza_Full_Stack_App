import { Link } from "react-router-dom";

function SingleStudentCard( {student} ){
  const getCohortName = () => {
    if (!student.cohort) return "N/A";
    try {
      return student.cohort.split("cohort/")[1]?.replace("/", "") || student.cohort;
    } catch {
      return student.cohort;
    }
  };

  
  return (
    <div className="p-6 border border-gray-300 dark:border-gray-700 rounded-lg shadow-lg bg-gray-50 dark:bg-gray-800">
      {/* Student Name */}
      <div className="font-bold text-2xl text-gray-900 dark:text-gray-100 mb-2">
        {student.first_name} {student.last_name}
      </div>
  
      {/* Cohort Information */}
      <div className="text-gray-600 dark:text-gray-400 mb-2">
        <span className="font-semibold">Cohort:</span> {getCohortName()}
      </div>
  
      {/* Email */}
      <div className="text-gray-600 dark:text-gray-400 mb-4">
        <span className="font-semibold">Email:</span> {student.email}
      </div>
    </div>
  );
}

export default SingleStudentCard;