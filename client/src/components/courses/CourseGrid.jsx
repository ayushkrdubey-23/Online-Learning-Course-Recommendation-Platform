export const CourseGrid = ({ courses, className = '' }) => {
  if (!courses || courses.length === 0) return null
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 ${className}`}>
      {courses.map((course) => (
        <div key={course._id}>
          <CourseCard course={course} />
        </div>
      ))}
    </div>
  )
}
