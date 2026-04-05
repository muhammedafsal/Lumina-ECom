export default function LoadingState() {
  return (
    <div className="space-y-6">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden animate-pulse">
          <div className="flex flex-col md:flex-row">
            {/* Image skeleton */}
            <div className="md:w-48 h-48 bg-gray-200" />
            
            {/* Content skeleton */}
            <div className="flex-1 p-6">
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-2" />
              <div className="h-8 bg-gray-200 rounded w-24 mb-4" />
              
              <div className="grid grid-cols-3 gap-4 mb-4">
                {[1, 2, 3].map((j) => (
                  <div key={j} className="text-center">
                    <div className="h-8 bg-gray-200 rounded w-12 mx-auto mb-1" />
                    <div className="h-3 bg-gray-200 rounded w-20 mx-auto" />
                  </div>
                ))}
              </div>
              
              <div className="bg-gray-100 rounded-lg p-4">
                <div className="h-4 bg-gray-200 rounded w-full mb-2" />
                <div className="h-4 bg-gray-200 rounded w-5/6" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
