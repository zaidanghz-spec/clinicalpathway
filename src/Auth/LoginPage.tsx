import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useAuth } from '../../contexts/AuthContext';
import { Heart, Mail, Lock, User, Building, Stethoscope, AlertCircle, CheckCircle2, Activity } from 'lucide-react';

export function LoginPage() {
  const { login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup form state
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupRole, setSignupRole] = useState<'doctor' | 'nurse' | 'medical_student' | 'admin'>('doctor');
  const [signupInstitution, setSignupInstitution] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const success = await login(loginEmail, loginPassword);
    
    setIsLoading(false);
    if (!success) {
      setError('Invalid email or password. Please try again.');
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    // Basic validation
    if (signupPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      setIsLoading(false);
      return;
    }

    const success = await signup(
      signupEmail,
      signupPassword,
      signupName,
      signupRole,
      signupInstitution
    );

    setIsLoading(false);
    if (!success) {
      setError('Email already exists. Please use a different email or login.');
    } else {
      setSuccess('Account created successfully! Redirecting...');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        {/* Left side - Branding */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden md:block"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-3 rounded-2xl">
              <Activity className="size-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl text-gray-900">Clinical Pathway</h1>
              <p className="text-gray-600">Evidence-Based Medicine</p>
            </div>
          </div>

          <h2 className="text-4xl text-gray-900 mb-6">
            Integrated Clinical Management System
          </h2>
          
          <p className="text-gray-600 text-lg mb-8">
            Access 10+ clinical pathways based on the latest evidence-based medicine, adapted for Indonesian practice with comprehensive guidelines from diagnosis to discharge.
          </p>

          <div className="grid gap-4">
            <div className="flex items-start gap-3">
              <div className="bg-teal-100 p-2 rounded-lg">
                <CheckCircle2 className="size-5 text-teal-600" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-1">30+ Common Diseases in Indonesia</h3>
                <p className="text-gray-600 text-sm">Dengue, Typhoid, TB, Pneumonia, ACS, Stroke, and many more</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-cyan-100 p-2 rounded-lg">
                <CheckCircle2 className="size-5 text-cyan-600" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-1">Interactive Decision Trees</h3>
                <p className="text-gray-600 text-sm">Branching pathways with clinical checklists for every decision point</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <CheckCircle2 className="size-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-1">ESC, WHO, IDAI Guidelines</h3>
                <p className="text-gray-600 text-sm">Based on the latest international guidelines applicable to Indonesia</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <CheckCircle2 className="size-5 text-purple-600" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-1">Emergency Protocols</h3>
                <p className="text-gray-600 text-sm">Time-critical interventions with specific time targets for emergency cases</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right side - Login/Signup Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-8 shadow-2xl">
            <div className="flex items-center justify-center mb-6 md:hidden">
              <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-3 rounded-2xl">
                <Activity className="size-8 text-white" />
              </div>
            </div>

            <div className="text-center mb-8">
              <h2 className="text-2xl text-gray-900 mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-gray-600">
                {isLogin 
                  ? 'Sign in to access clinical pathways' 
                  : 'Join thousands of healthcare professionals'}
              </p>
            </div>

            {/* Toggle Login/Signup */}
            <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => {
                  setIsLogin(true);
                  setError('');
                  setSuccess('');
                }}
                className={`flex-1 py-2 rounded-md transition-all ${
                  isLogin 
                    ? 'bg-white text-teal-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => {
                  setIsLogin(false);
                  setError('');
                  setSuccess('');
                }}
                className={`flex-1 py-2 rounded-md transition-all ${
                  !isLogin 
                    ? 'bg-white text-teal-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Error/Success Messages */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2"
              >
                <AlertCircle className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-800">{error}</p>
              </motion.div>
            )}

            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2"
              >
                <CheckCircle2 className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-green-800">{success}</p>
              </motion.div>
            )}

            {/* Login Form */}
            {isLogin ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="doctor@hospital.com"
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded border-gray-300 text-teal-600 focus:ring-teal-500" />
                    <span className="text-gray-600">Remember me</span>
                  </label>
                  <a href="#" className="text-teal-600 hover:text-teal-700">
                    Forgot password?
                  </a>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white py-3 text-base"
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </Button>

                <div className="text-center text-sm text-gray-600">
                  Demo credentials: <span className="text-teal-600">demo@doctor.com</span> / <span className="text-teal-600">demo123</span>
                </div>
              </form>
            ) : (
              /* Signup Form */
              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      placeholder="Dr. John Doe"
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      placeholder="doctor@hospital.com"
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                    <input
                      type="password"
                      required
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">Role / Position</label>
                  <div className="relative">
                    <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                    <select
                      required
                      value={signupRole}
                      onChange={(e) => setSignupRole(e.target.value as any)}
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
                    >
                      <option value="doctor">Doctor / Physician</option>
                      <option value="nurse">Nurse / Midwife</option>
                      <option value="medical_student">Medical Student</option>
                      <option value="admin">Healthcare Admin</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">Institution (Optional)</label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                    <input
                      type="text"
                      value={signupInstitution}
                      onChange={(e) => setSignupInstitution(e.target.value)}
                      placeholder="RSUP Dr. Cipto Mangunkusumo"
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white py-3 text-base"
                >
                  {isLoading ? 'Creating account...' : 'Create Account'}
                </Button>

                <p className="text-xs text-gray-600 text-center">
                  By signing up, you agree to our Terms of Service and Privacy Policy
                </p>
              </form>
            )}
          </Card>

          {/* Additional Info */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              For institutional access or bulk licensing, contact{' '}
              <a href="mailto:admin@clinicalpathway.id" className="text-teal-600 hover:text-teal-700">
                admin@clinicalpathway.id
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}