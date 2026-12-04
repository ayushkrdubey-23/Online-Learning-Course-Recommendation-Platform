import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { quizService } from '../services/quizService.js'
import { Loader } from '../components/common/Loader.jsx'
import { EmptyState } from '../components/common/EmptyState.jsx'
import { Button } from '../components/common/Button.jsx'
import { Play, AlertCircle, CheckCircle, Clock } from 'lucide-react'

export default function QuizPage() {
  const { quizId } = useParams()
  const navigate = useNavigate()
  const [quiz, setQuiz] = useState(null)
  const [answers, setAnswers] = useState({})
  const [currentIndex, setCurrentIndex] = useState(0)
  [currentIndex, setCurrentIndex]
  const [submitted, setSubmitted] = useState(false)
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitLoading, setSubmitLoading] = useState(false)

  const fetchQuiz = async () => {
    try {
      const res = await quizService.get(quizId)
      setQuiz(res.data.quiz)
    } catch (err) {
      setError(err.response?.data?.message || 'Quiz not found')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuiz()
  }, [quizId])

  const questions = quiz?.questions || []
  const question = questions[currentIndex]

  const selectAnswer = (optionIndex) => {
    setAnswers({ ...answers, [question._id]: optionIndex })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitLoading(true)
    try {
      const answerList = questions.map((q) => ({
        questionId: q._id,
        selectedOptionIndex: answers[q._id] ?? null,
      }))
      const res = await quizService.submit(quizId, answerList)
      setResults(res.data.results)
      setSubmitted(true)
    } catch (err) {
      setError(err.response?.data?.message || 'Quiz submission failed')
    } finally {
      setSubmitLoading(false)
    }
  }

  const percentage = submitted ? results?.attempt?.percentage : 0
  const passed = submitted ? results?.attempt?.passed : false

  if (loading) return <Loader message="Loading quiz..." />
  if (error || !quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <EmptyState title={error || 'Quiz not found'} />
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{quiz.title}</h2>
            <p className="text-gray-500 text-sm">{quiz.description}</p>
          </div>
          <span className="text-xs font-semibold px-2 py-1 rounded bg-indigo-100 text-indigo-700">
            {questions.length} questions
          </span>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            {questions.map((q, i) => (
              <div key={q._id} className="space-y-3 p-4 rounded-lg border border-gray-200 bg-gray-50">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-gray-500">Q{i + 1}</span>
                  <h4 className="font-semibold text-gray-900">{q.question}</h4>
                </div>
                <div className="space-y-2">
                  {q.options.map((opt, oi) => (
                    <label key={oi} className="block cursor-pointer">
                      <input
                        type="radio"
                        name={`q-${q._id}`}
                        value={oi}
                        checked={answers[q._id] === oi}
                        onChange={() => selectAnswer(oi)}
                        className="sr-only peer"
                      />
                      <div className="flex items-center gap-3 p-3 rounded-lg border transition-colors peer-checked:border-indigo-500 peer-checked:bg-indigo-50 peer-checked:text-indigo-700">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          answers[q._id] === oi
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-gray-300 bg-white text-gray-400'
                        }`}>
                          {answers[q._id] === oi && '✓'}
                        </div>
                        <span className="text-sm font-medium">{opt}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Question {currentIndex + 1} of {questions.length}
              </p>
              <Button variant="primary" type="submit" className="px-6 py-2" disabled={submitLoading}>
                {submitLoading ? 'Submitting...' : 'Submit Quiz'}
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-5">
            <div className="text-center">
              <div className={`w-20 h-20 rounded-full flex flex-col items-center justify-center mx-auto mb-4 ${
                passed ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'
              }`}>
                <span className="text-2xl font-bold">{percentage}%</span>
                <span className="text-xs font-semibold uppercase">{passed ? 'Passed' : 'Not passed'}</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Score: {results.attempt.score} / {questions.length}</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-3">Review your answers</h3>
            <div className="space-y-3">
              {results.results.map((r) => (
                <div key={r.questionId} className="p-3 rounded-lg border">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                      r.isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {r.isCorrect ? '✓' : '✗'}
                    </span>
                    <span className="text-sm font-medium text-gray-800">{r.isCorrect ? 'Correct' : 'Incorrect'}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{r.explanation}</p>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-200 flex gap-3">
              <Button variant="outline" onClick={() => navigate(-1)}>
                Back to course
              </Button>
              <Button variant="ghost" onClick={() => setSubmitted(false)}>
                Retake
              </Button>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-4 p-3 rounded-lg bg-red-50 text-sm text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}
    </div>
  )
}
