export const RecommendationSection = ({
  title,
  subtitle,
  courses,
  className = '',
  emptyMessage = 'No recommendations available',
}) => {
  if (!courses || courses.length === 0) {
    return (
      <section className={className}>
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {subtitle && <span className="text-xs font-medium text-gray-500">{subtitle}</span>}
        </div>
        <p className="text-gray-500 text-sm">{emptyMessage}</p>
      </section>
    )
  }

  return (
    <section className={className}>
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {subtitle && <span className="text-xs font-medium text-gray-500">{subtitle}</span>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((item) => {
          const course = item.course || item
          const reasons = item.reasons || []
          return (
            <div key={course._id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
              <div className="h-32 bg-gray-200 rounded-lg overflow-hidden mb-3">
                <img
                  src={course.thumbnailUrl || 'https://via.placeholder.com/400x250/4f46e5/ffffff?text=Course'}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">{course.title}</h4>
              <p className="text-xs text-gray-500 mb-3">{course.category}</p>
              <div className="space-y-1 text-xs text-gray-600 mb-3">
                {reasons.map((r, i) => (
                  <div key={i} className="flex items-start gap-1">
                    <span className="text-indigo-500">▹</span>
                    {r}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
