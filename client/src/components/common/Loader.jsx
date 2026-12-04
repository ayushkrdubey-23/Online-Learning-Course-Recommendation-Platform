export const Loader = ({ className = '', message = 'Loading...' }) => (
  <div className={`flex flex-col items-center justify-center gap-2 py-10 ${className}`}>
    <div className="w-8 h-8 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin"></div>
    <p className="text-gray-500 text-sm">{message}</p>
  </div>
)
