export default function MovieDetailSkeleton() {
  return (
    <div className="container mx-auto p-4 md:p-8 animate-pulse">
      <div className="md:flex md:space-x-8">
        <div className="md:w-1/3 flex-shrink-0">
          <div className="relative w-full aspect-[2/3] rounded-lg bg-gray-700"></div>
        </div>
        <div className="md:w-2/3 mt-6 md:mt-0">
          <div className="h-10 bg-gray-700 rounded w-3/4 mb-4"></div>
          <div className="h-6 bg-gray-700 rounded w-1/2 mb-6"></div>
          <div className="h-8 bg-gray-700 rounded w-1/3 mb-8"></div>
          <div className="h-6 bg-gray-700 rounded w-1/4 mb-2"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-700 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    </div>
  );
}