function LoadingDegreeCard() {
  return (
    <div className="p-4 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-gray-50 dark:bg-gray-700 animate-pulse">
      <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
      <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-1/4"></div>
      <div className="inline-block mt-3 px-4 py-2 h-9 bg-gray-300 dark:bg-gray-600 rounded-lg w-32"></div>
    </div>
  );
}

export default LoadingDegreeCard;