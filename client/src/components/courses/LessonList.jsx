import { ChevronRight } from 'lucide-react'

export const LessonList = ({ lessons, activeLessonId, onSelect, completedIds = [] }) => {
  if (!lessons || lessons.length === 0) {
    return <div className="text-gray-500 text-sm text-center py-4">No lessons available</div>
  }

  let index = 0
  const flat = lessons.map((m) =>
    m.lessons.map((l) => {
      index++
      return { ...l, moduleTitle: m.title, index }
    })
  ).flat()

  return (
    <div className="space-y-1">
      {flat.map((lesson) => {
        const completed = completedIds.includes(lesson._id)
        const active = activeLessonId === lesson._id
        return (
          <button
            key={lesson._id}
            onClick={() => onSelect(lesson)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-colors ${
              active
                ? 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                : 'text-gray-600 hover:bg-gray-50'
            } ${completed ? 'opacity-75' : ''}`}
          >
            <span className="w-5 h-5 rounded-full border flex items-center justify-center text-xs font-medium shrink-0 ${
              completed ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-gray-300 text-gray-400'
            }">
              {completed ? '✓' : lesson.index}
            </span>
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">{lesson.title}</div>
              <div className="text-[10px] text-gray-400 truncate">{lesson.moduleTitle}</div>
            </div>
            <ChevronRight className="w-3 h-3 text-gray-400 shrink-0" />
          </button>
        )
      })}
    </div>
  )
}
