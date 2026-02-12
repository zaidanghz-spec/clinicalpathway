import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from '../ui/card';
import { FloatingInput } from '../ui/floating-input';
import { AnimatedButton } from '../ui/animated-button';
import { useAuth } from '../../contexts/AuthContext';
import { Mail, Lock, User, Building, Stethoscope, AlertCircle, CheckCircle2, Activity, Shield, TrendingUp, Clock } from 'lucide-react';

export function EnhancedLoginPage() {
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
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-cyan-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Subtle animated background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(20, 184, 166, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(20, 184, 166, 0.1) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left side - Branding */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="hidden md:block"
        >
          {/* Logo with scale animation */}
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-3 rounded-2xl shadow-lg">
              <Activity className="size-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl text-gray-900">Clinical Pathway</h1>
              <p className="text-gray-600">Evidence-Based Medicine</p>
            </div>
          </motion.div>

          <motion.h2
            className="text-4xl text-gray-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          >
            Enterprise Clinical<br />Decision Support
          </motion.h2>
          
          <motion.p
            className="text-gray-600 text-lg mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            Access evidence-based clinical pathways trusted by healthcare institutions worldwide. Streamline care delivery and improve patient outcomes.
          </motion.p>

          <div className="grid gap-4">
            {[
              { icon: CheckCircle2, color: "teal", title: "30+ Evidence-Based Pathways", desc: "Dengue, TB, ACS, Heart Failure, and more" },
              { icon: Shield, color: "cyan", title: "International Guidelines", desc: "ESC, WHO, IDAI, ACC/AHA standards" },
              { icon: TrendingUp, color: "blue", title: "Proven Outcomes", desc: "40% reduction in length of stay" },
              { icon: Clock, color: "purple", title: "Emergency Protocols", desc: "Time-critical intervention tracking" },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.4 + idx * 0.1, ease: [0.4, 0, 0.2, 1] }}
              >
                <div className={`bg-${feature.color}-100 p-2 rounded-lg flex-shrink-0`}>
                  <feature.icon className={`size-5 text-${feature.color}-600`} />
                </div>
                <div>
                  <h3 className="text-gray-900 mb-0.5">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right side - Login/Signup Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <Card className="p-8 shadow-2xl bg-white/95 backdrop-blur-sm">
            <div className="flex items-center justify-center mb-6 md:hidden">
              <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-3 rounded-2xl shadow-lg">
                <Activity className="size-8 text-white" />
              </div>
            </div>

            <motion.div
              className="text-center mb-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <h2 className="text-2xl text-gray-900 mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-gray-600">
                {isLogin 
                  ? 'Sign in to access clinical pathways' 
                  : 'Join healthcare professionals worldwide'}
              </p>
            </motion.div>

            {/* Toggle Login/Signup with horizontal slide */}
            <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg relative">
              <motion.div
                className="absolute inset-y-1 w-[calc(50%-4px)] bg-white rounded-md shadow-sm"
                initial={false}
                animate={{ x: isLogin ? 4 : 'calc(100% + 4px)' }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              />
              <button
                onClick={() => {
                  setIsLogin(true);
                  setError('');
                  setSuccess('');
                }}
                className={`flex-1 py-2 rounded-md transition-colors duration-300 relative z-10 ${
                  isLogin ? 'text-teal-600' : 'text-gray-600'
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
                className={`flex-1 py-2 rounded-md transition-colors duration-300 relative z-10 ${
                  !isLogin ? 'text-teal-600' : 'text-gray-600'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Error/Success Messages */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2"
                >
                  <AlertCircle className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-800">{error}</p>
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2"
                >
                  <CheckCircle2 className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-green-800">{success}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Forms with horizontal slide transition */}
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                {isLogin ? (
                  <motion.form
                    key="login"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    onSubmit={handleLogin}
                    className="space-y-5"
                  >
                    <FloatingInput
                      label="Email Address"
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      icon={Mail}
                      success={loginEmail.includes('@')}
                    />

                    <FloatingInput
                      label="Password"
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      icon={Lock}
                    />

                    <div className="flex items-center justify-between text-sm">
                      <motion.label 
                        className="flex items-center gap-2 cursor-pointer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <input type="checkbox" className="rounded border-gray-300 text-teal-600 focus:ring-teal-500" />
                        <span className="text-gray-600">Remember me</span>
                      </motion.label>
                      <motion.a 
                        href="#" 
                        className="text-teal-600 hover:text-teal-700 transition-colors"
                        whileHover={{ x: 2 }}
                      >
                        Forgot password?
                      </motion.a>
                    </div>

                    <AnimatedButton
                      type="submit"
                      isLoading={isLoading}
                      loadingText="Signing in..."
                      fullWidth
                      variant="primary"
                    >
                      Sign In
                    </AnimatedButton>

                    <motion.div 
                      className="text-center text-sm text-gray-600 pt-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      Demo: <span className="text-teal-600">demo@doctor.com</span> / <span className="text-teal-600">demo123</span>
                    </motion.div>
                  </motion.form>
                ) : (
                  <motion.form
                    key="signup"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    onSubmit={handleSignup}
                    className="space-y-5"
                  >
                    <FloatingInput
                      label="Full Name"
                      type="text"
                      required
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      icon={User}
                      success={signupName.length > 2}
                      placeholder="e.g., Dr. Sarah Johnson"
                    />

                    <FloatingInput
                      label="Email Address"
                      type="email"
                      required
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      icon={Mail}
                      success={signupEmail.includes('@') && signupEmail.includes('.')}
                      placeholder="e.g., doctor@hospital.com"
                    />

                    <FloatingInput
                      label="Password"
                      type="password"
                      required
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      icon={Lock}
                      success={signupPassword.length >= 6}
                      error={signupPassword.length > 0 && signupPassword.length < 6 ? 'Minimum 6 characters' : ''}
                      placeholder="Minimum 6 characters"
                    />

                    <div className="relative">
                      <label className="block text-sm text-gray-700 mb-2">
                        Role / Position
                      </label>
                      <div className="relative">
                        <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-teal-600 z-10 pointer-events-none" />
                        <select
                          required
                          value={signupRole}
                          onChange={(e) => setSignupRole(e.target.value as any)}
                          className="w-full pl-11 pr-4 py-3.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all appearance-none bg-white text-gray-900 cursor-pointer hover:border-teal-400"
                        >
                          <option value="doctor">Doctor / Physician</option>
                          <option value="nurse">Nurse / Midwife</option>
                          <option value="medical_student">Medical Student</option>
                          <option value="admin">Healthcare Admin</option>
                        </select>
                        {/* Custom dropdown arrow */}
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                          <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1.5 ml-1">
                        Select your professional role
                      </p>
                    </div>

                    <FloatingInput
                      label="Institution"
                      type="text"
                      required
                      value={signupInstitution}
                      onChange={(e) => setSignupInstitution(e.target.value)}
                      icon={Building}
                      success={signupInstitution.length > 2}
                      placeholder="e.g., RSUP Dr. Cipto Mangunkusumo"
                    />

                    <AnimatedButton
                      type="submit"
                      isLoading={isLoading}
                      loadingText="Creating account..."
                      fullWidth
                      variant="primary"
                    >
                      Create Account
                    </AnimatedButton>

                    <motion.p 
                      className="text-xs text-gray-600 text-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      By signing up, you agree to our Terms and Privacy Policy
                    </motion.p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Card>

          {/* Additional Info */}
          <motion.div
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-sm text-gray-600">
              For institutional access, contact{' '}
              <motion.a 
                href="mailto:admin@clinicalpathway.id" 
                className="text-teal-600 hover:text-teal-700 transition-colors"
                whileHover={{ scale: 1.02 }}
              >
                admin@clinicalpathway.id
              </motion.a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}