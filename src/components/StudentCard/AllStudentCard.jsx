import { Link } from "react-router-dom";

function AllStudentCard( {student} ){
  return (
    <div className="p-4 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-gray-50 dark:bg-gray-700">
      <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
        {student.first_name} {student.last_name}
      </h2>
      <div className="text-gray-500 dark:text-gray-400">Email: {student.email}</div>

      <Link
        to={"/student/" + student.student_id + "/"}
        className="inline-block mt-3 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg shadow hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300"
      >
        View Student
      </Link>
    </div>
  );
}

export default AllStudentCard;