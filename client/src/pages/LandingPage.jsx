import { Link } from 'react-router-dom'
import { ArrowRight, Play, Monitor, GraduationCap, Users, ShieldCheck } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">
                O
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">LearnHub</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/courses" className="text-sm font-medium text-gray-600 hover:text-indigo-600">
                Browse Courses
              </Link>
              <Link to="#features" className="text-sm font-medium text-gray-600 hover:text-indigo-600">
                Features
              </Link>
              <Link to="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-indigo-600">
                Recommendations
              </Link>
              
              <Link
                 to="/register"
                 className="btn-primary px-4 py-2 text-sm"
              >
                  Get started
              </Link>

            </div>
            <button className="md:hidden p-2 text-gray-600">☰</button>
          </div>
        </div>
      </nav>

      <section className="pt-20 pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-6">
              Learn Smarter. <span className="text-indigo-600">Grow Faster.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              A full-stack online learning platform with personalized course
              recommendations. Build skills, track progress, and grow your career.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/register" className="btn-primary px-8 py-3 text-base w-full sm:w-auto">
                Get Started <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link to="/courses" className="btn-outline px-8 py-3 text-base w-full sm:w-auto">
                Browse Courses
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Play, label: 'Video Lessons', desc: 'Watch lessons at your own pace.' },
              { icon: GraduationCap, desc: 'Track your progress and earn completion.' },
              { icon: ShieldCheck, desc: 'Personalized recommendations based on your skills.' },
            ].map((f) => (
              <div key={f.label} className="p-6 rounded-xl border border-gray-200 bg-gray-50">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.label}</h3>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Courses</h2>
            <p className="text-gray-600">Explore our most popular courses.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Complete Web Development Bootcamp',
                category: 'Web Development',
                duration: 40,
                skills: ['HTML', 'CSS', 'JavaScript'],
                thumbnail: 'https://via.placeholder.com/400x250/4f46e5/ffffff?text=Web+Dev',
              },
              {
                title: 'React.js from Scratch',
                category: 'Web Development',
                duration: 35,
                skills: ['React.js', 'JavaScript'],
                thumbnail: 'https://via.placeholder.com/400x250/4f46e5/ffffff?text=React',
              },
              {
                title: 'Python for Data Science',
                category: 'Data Science',
                duration: 45,
                skills: ['Python', 'Data Analytics'],
                thumbnail: 'https://via.placeholder.com/400x250/4f46e5/ffffff?text=Data+Science',
              },
              {
                title: 'Cybersecurity Fundamentals',
                category: 'Cybersecurity',
                duration: 40,
                skills: ['Cybersecurity'],
                thumbnail: 'https://via.placeholder.com/400x250/4f46e5/ffffff?text=Cybersecurity',
              },
            ].map((c) => (
              <div key={c.title} className="card p-4 hover:shadow-md transition-shadow">
                <div className="h-36 bg-gray-200 rounded-lg overflow-hidden mb-3">
                  <img src={c.thumbnail} alt={c.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                    {c.category}
                  </span>
                  <span className="text-xs font-medium text-gray-500">{c.duration}h</span>
                </div>
                <h3 className="font-semibold text-gray-900 leading-tight mb-2">{c.title}</h3>
                <div className="flex gap-1">
                  {c.skills.map((s) => (
                    <span key={s} className="text-[10px] px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How recommendations work</h2>
            <p className="text-gray-600">A hybrid engine that understands your goals.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Content-based',
                desc: 'Matches your interests, skills, and target skills against course content.',
              },
              {
                title: 'Collaborative',
                desc: 'Finds learners like you and recommends what they found useful.',
              },
              {
                title: 'Skill-gap',
                desc: 'Recommends courses that teach your missing target skills.',
              },
            ].map((f) => (
              <div key={f.title} className="p-6 rounded-xl border border-gray-200 bg-white">
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-gray-500 text-sm">© 2026 LearnHub. Built with MERN.</span>
          <div className="flex gap-4">
            <Link to="/" className="text-gray-600 hover:text-indigo-600 text-sm">Home</Link>
            <Link to="/courses" className="text-gray-600 hover:text-indigo-600 text-sm">Courses</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
