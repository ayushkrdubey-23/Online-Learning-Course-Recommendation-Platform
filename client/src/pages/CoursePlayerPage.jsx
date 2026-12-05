import { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { learningService } from '../services/learningService.js'
import { courseService } from '../services/courseService.js'
import { Loader } from '../components/common/Loader.jsx'
import { EmptyState } from '../components/common/EmptyState.jsx'
import { Button } from '../components/common/Button.jsx'
import { ProgressBar } from '../components/common/ProgressBar.jsx'
import { LessonList } from '../components/courses/LessonList.jsx'
import { Play, Pause, ChevronLeft, ChevronRight, Clock, CheckCircle } from 'lucide-react'
import { formatDuration } from '../utils/formatters.js'

const SAMPLE_VIDEO =
  'https://www.w3schools.com/html/mov_bbb.mp4'

export default function CoursePlayerPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [progress, setProgress] = useState(null)
  const [activeLesson, setActiveLesson] = useState(null)
  const [activeModuleIndex, setActiveModuleIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [videoError, setVideoError] = useState('')
  const videoRef = useRef(null)

  const load = async () => {
    try {
      const [c, p] = await Promise.all([
        courseService.get(courseId),
        learningService.getProgress(courseId),
      ])
      const coursePayload = c.data?.data ?? c.data
      const progressPayload = p.data?.data ?? p.data
      const loadedCourse = coursePayload?.course
      const loadedProgress = progressPayload?.progress

      if (!loadedCourse) {
        throw new Error('Course information was not returned by the server.')
      }

      setCourse(loadedCourse)
      setProgress(loadedProgress ?? null)

      const first = loadedCourse.modules?.[0]?.lessons?.[0]
      setActiveLesson(first || null)
      setActiveModuleIndex(0)
      setVideoError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load course')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [courseId])

  const completedIds = progress?.completedLessonIds || []

  const flatLessons = course?.modules.flatMap((m, mi) =>
    m.lessons.map((l) => ({ ...l, moduleIndex: mi }))
  ) || []

  const currentIndex = flatLessons.findIndex((l) => l._id === activeLesson?._id)
  const isCompleted = completedIds.includes(activeLesson?._id)

  const handleSelect = (lesson, moduleIndex) => {
    setActiveLesson(lesson)
    setActiveModuleIndex(moduleIndex)
    setIsPlaying(false)
    setVideoError('')
    if (videoRef.current) videoRef.current.pause()
  }

  const handleComplete = async () => {
    if (!activeLesson) return
    try {
      await learningService.markLessonComplete(courseId, activeLesson._id)
      const p = await learningService.getProgress(courseId)
      setProgress(p.data?.data?.progress ?? p.data?.progress ?? null)
      setActiveLesson((prev) => {
        const next = flatLessons[currentIndex + 1]
        return next || prev
      })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to mark complete')
    }
  }

  const handleNext = () => {
    const next = flatLessons[currentIndex + 1]
    if (next) {
      setActiveLesson(next)
      setActiveModuleIndex(next.moduleIndex)
      setIsPlaying(false)
    }
  }

  const handlePrev = () => {
    const prev = flatLessons[currentIndex - 1]
    if (prev) {
      setActiveLesson(prev)
      setActiveModuleIndex(prev.moduleIndex)
      setIsPlaying(false)
    }
  }

  if (loading) return <Loader message="Loading player..." />
  if (error || !course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <EmptyState title={error || 'Course not found'} />
      </div>
    )
  }

  const pct = progress?.progressPercentage || 0

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-72px)] overflow-hidden">
      <aside className="lg:w-72 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="font-bold text-lg text-gray-900">{course.title}</h2>
          <p className="text-xs text-gray-500 mt-1">{course.shortDescription}</p>
        </div>
        <div className="p-3 border-b border-gray-200 bg-gray-50">
          <ProgressBar value={pct} label="Course progress" showLabel />
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          <h3 className="text-xs font-semibold uppercase text-gray-400 mb-3">Modules</h3>
          {course.modules.map((module, mi) => (
            <div key={mi} className="mb-3">
              <h4 className="text-xs font-medium text-gray-600 mb-1 capitalize">{module.title}</h4>
              <div className="space-y-0.5">
                {module.lessons.map((lesson) => (
                  <button
                    key={lesson._id}
                    onClick={() => handleSelect(lesson, mi)}
                    className={`w-full text-left px-2 py-1.5 rounded text-xs transition-colors ${
                      activeLesson?._id === lesson._id
                        ? 'bg-indigo-50 text-indigo-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    } ${completedIds.includes(lesson._id) ? 'opacity-70' : ''}`}
                  >
                    {completedIds.includes(lesson._id) && (
                      <CheckCircle className="w-3 h-3 mr-1.5 text-indigo-600 fill-current" />
                    )}
                    {lesson.title}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      <main className="flex-1 flex flex-col bg-gray-50 overflow-hidden">
        <div className="border-b border-gray-200 bg-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={handlePrev} disabled={currentIndex <= 0} className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 disabled:opacity-50">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div>
              <h3 className="font-bold text-gray-900">{activeLesson?.title}</h3>
              <p className="text-xs text-gray-500">
                {activeLesson?.moduleTitle} â€¢ {activeLesson?.duration} min
              </p>
            </div>
            <button onClick={handleNext} disabled={currentIndex >= flatLessons.length - 1} className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 disabled:opacity-50">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-700">{pct}% complete</span>
            <button onClick={handleComplete} disabled={isCompleted} className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
              isCompleted ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}>
              {isCompleted ? 'Completed' : 'Mark Complete'}
            </button>
          </div>
        </div>

        <div className="flex-1 p-8 flex items-center justify-center">
          <div className="w-full max-w-4xl bg-gray-900 rounded-xl overflow-hidden shadow-lg aspect-video relative">
            <video
              ref={videoRef}
              src={activeLesson?.videoUrl || SAMPLE_VIDEO}
              className="w-full h-full"
              controls
              autoPlay
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoError('Video unavailable')}
            />
            {!activeLesson?.videoUrl && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800 text-gray-300">
                <Play className="w-12 h-12 mb-2 text-gray-500" />
                <p className="text-sm">Sample video placeholder</p>
                <p className="text-xs mt-1">Configure a lesson videoUrl to play content.</p>
              </div>
            )}
            {videoError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-white z-10">
                <p className="text-sm">{videoError}</p>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-gray-200 bg-white p-4">
          <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
          <p className="text-gray-600 text-sm">{activeLesson?.description || 'No description available.'}</p>
          {activeLesson?.resources && activeLesson.resources.length > 0 && (
            <div className="mt-4">
              <h5 className="text-xs font-semibold text-gray-500 mb-2">Resources</h5>
              <ul className="space-y-1">
                {activeLesson.resources.map((r, i) => (
                  <li key={i} className="text-sm">
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                      {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
