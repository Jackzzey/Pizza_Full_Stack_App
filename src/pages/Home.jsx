import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-6">
            <div className="max-w-2xl w-full text-center">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    Welcome to the University Portal
                </h1>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
                    Manage cohorts, students, and course information easily through this platform.
                </p>
                <div className="flex justify-center space-x-4">
                    <Link
                        to="/degrees/all"
                        className="block py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                    >
                        All Degrees
                    </Link>
                    <Link
                        to="/cohorts/all"
                        className="block py-2 px-4 bg-green-600 text-white rounded hover:bg-green-700 transition"
                    >
                        All Cohorts
                    </Link>
                    <Link
                        to="/modules/all"
                        className="block py-2 px-4 bg-purple-600 text-white rounded hover:bg-purple-700 transition"
                    >
                        All Modules
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Home;
