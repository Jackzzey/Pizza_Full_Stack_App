function LoadingCohortCard() {
  return (
    <div className="p-4 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md bg-gray-50 dark:bg-gray-700 animate-pulse">
      {/* Title placeholder */}
      <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-2/3 mb-2"></div>

      {/* Year & Degree placeholders */}
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/3 mb-1"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-3"></div>

      {/* Button placeholder */}
      <div className="h-8 bg-gray-400 dark:bg-gray-500 rounded w-1/3"></div>
    </div>
  );
}

export default LoadingCohortCard;