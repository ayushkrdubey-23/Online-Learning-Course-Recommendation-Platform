import { Link } from 'react-router-dom'
import { formatDuration } from '../../utils/formatters.js'
import { Play, User as UserIcon, Star } from 'lucide-react'

export const CourseCard = ({ course, onEnroll, enrolled, enrolling = false }) => {
  const handleEnroll = (e) => {
    e.stopPropagation()
    if (onEnroll) onEnroll(course)
  }

  return (
    <article className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md group cursor-pointer">
      <div className="relative h-48 overflow-hidden">
        <img
          src={course.thumbnailUrl || 'https://via.placeholder.com/800x450/4f46e5/ffffff?text=Course'}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {enrolled && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white text-indigo-600 flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold">
              <Play className="w-3 h-3" /> Enrolled
            </div>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
            {course.category}
          </span>
          <span className="text-xs font-medium text-gray-500">{formatDuration(course.duration)}</span>
        </div>
        <Link to={`/courses/${course._id}`} className="block mb-2">
          <h3 className="font-semibold text-gray-900 leading-tight group-hover:text-indigo-600 transition-colors">
            {course.title}
          </h3>
        </Link>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{course.shortDescription}</p>
        <div className="flex items-center gap-2">
          {course.skillsTaught?.slice(0, 3).map((skill) => (
            <span key={skill} className="text-[10px] px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-medium">
              {skill}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
          <UserIcon className="w-3 h-3" />
          <span>Instructor</span>
        </div>
      </div>
      <div className="px-4 pb-3">
        <button
          onClick={handleEnroll}
          disabled={enrolled || enrolling || !onEnroll}
          className="w-full btn-primary py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {enrolling ? 'Enrolling...' : enrolled ? 'Enrolled' : 'Enroll'}
        </button>
      </div>
    </article>
  )
}
