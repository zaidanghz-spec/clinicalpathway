import { Link } from 'react-router';
import { motion } from 'motion/react';
import { 
  ClipboardList, 
  Brain, 
  AlertCircle, 
  TrendingUp, 
  Clock,
  CheckCircle2,
  Activity,
  Heart,
  History,
  PlayCircle,
  FileText
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePathwaySessions } from '../hooks/usePathwaySessions';
import Navbar from '../components/Navbar';
import { useEffect } from 'react';

export default function HomePage() {
  const { user } = useAuth();
  const { sessions, loading } = usePathwaySessions();

  // Calculate stats from real sessions
  const completedSessions = sessions.filter(s => s.status === 'completed');
  const inProgressSessions = sessions.filter(s => s.status === 'in_progress');
  
  // Get recent sessions (max 3)
  const recentSessions = sessions.slice(0, 3);

  const quickActions = [
    {
      to: '/pathways',
      title: 'Clinical Pathways',
      description: 'Access evidence-based protocols',
      icon: ClipboardList,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
    },
    {
      to: '/anamnesis-guided',
      title: 'Guided Anamnesis',
      description: 'OPQRST framework with AI support',
      icon: Brain,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
    },
    {
      to: '/emergency',
      title: 'Emergency Protocols',
      description: 'Time-critical interventions',
      icon: AlertCircle,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      textColor: 'text-red-700',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-blue-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-3xl p-8 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">
                  Welcome back, Dr. {user?.name}! 👋
                </h1>
                <p className="text-teal-100">
                  {new Date().toLocaleDateString('id-ID', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div className="hidden md:block">
                <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <Activity className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.to}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={action.to}
                  className="block bg-white rounded-2xl p-6 shadow-md border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all group"
                >
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${action.color} mb-4`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-slate-900 mb-2 group-hover:text-teal-600 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-sm text-slate-600">{action.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">Recent Activity</h2>
                <Link to="/pathways" className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                  View All →
                </Link>
              </div>

              <div className="space-y-4">
                {loading ? (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <p className="text-slate-500 text-sm">Loading activity...</p>
                  </div>
                ) : recentSessions.length > 0 ? (
                  recentSessions.map((session, index) => {
                    const timeAgo = new Date(session.startedAt).toLocaleString('id-ID');
                    
                    return (
                      <motion.div
                        key={session.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          session.status === 'completed' ? 'bg-green-100' : 'bg-blue-100'
                        }`}>
                          {session.status === 'completed' ? (
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                          ) : (
                            <Clock className="w-5 h-5 text-blue-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-slate-900">{session.diseaseName}</div>
                          <div className="text-xs text-slate-500">{timeAgo}</div>
                        </div>
                        <div className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          session.status === 'completed' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {session.status === 'completed' ? 'Completed' : 'In Progress'}
                        </div>
                      </motion.div>
                    );
                  })
                ) : (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500 text-sm">No recent activity</p>
                    <Link 
                      to="/pathways" 
                      className="text-teal-600 hover:text-teal-700 text-sm font-medium mt-2 inline-block"
                    >
                      Start a pathway →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200">
              <h3 className="font-semibold text-slate-900 mb-4">Today's Overview</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <ClipboardList className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-600">Pathways Used</div>
                      <div className="font-bold text-slate-900">{sessions.length}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-600">Completed</div>
                      <div className="font-bold text-slate-900">{completedSessions.length}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Brain className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-600">Anamnesis</div>
                      <div className="font-bold text-slate-900">{inProgressSessions.length}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
              <Heart className="w-8 h-8 mb-3 opacity-80" />
              <h3 className="font-bold mb-2">Evidence-Based Care</h3>
              <p className="text-sm text-purple-100 mb-4">
                All protocols aligned with WHO & Indonesian guidelines
              </p>
              <Link 
                to="/organ-system"
                className="inline-block bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                Explore Resources →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}