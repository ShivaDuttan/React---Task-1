import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SafeImage } from '../components/SafeImage';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('john.doe@example.com');
  const [password, setPassword] = useState('••••••••');

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ecf2f9] dark:bg-[#25293c] px-5 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link to="/" className="inline-block mb-5">
            <SafeImage
              src="/images/logo-dark.png"
              alt="Silk"
              width={150}
              height={33}
              className="h-9 w-auto object-contain mx-auto dark:brightness-0 dark:invert"
              fallbackText="SILK"
            />
          </Link>
          <h4 className="text-xl font-semibold text-[#222d33] dark:text-white">
            Sign in to your account
          </h4>
        </div>

        <div className="silk-card p-7 sm:p-10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="space-y-5"
          >
            <div>
              <label className="block text-sm font-medium text-[#222d33] dark:text-white mb-1.5">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full h-10 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white focus:outline-none focus:border-[#2274a5]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#222d33] dark:text-white mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full h-10 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white focus:outline-none focus:border-[#2274a5]"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 text-[#6d6b77] dark:text-[#c5c8d8] cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#2274a5] w-4 h-4" />
                Remember me
              </label>
              <Link to="/forgot-password" className="font-medium text-[#2274a5] hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 text-sm font-medium rounded-md btn-silk-primary cursor-pointer"
            >
              Sign in
            </button>
          </form>

          <div className="mt-8">
            <div className="relative border-t border-[#dee2e6] dark:border-[#3a405c] flex justify-center mb-5">
              <span className="bg-white dark:bg-[#2b3047] px-4 text-xs text-[#222d33] dark:text-[#c5c8d8] -mt-2.5">
                or continue with
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="py-2 text-sm font-medium rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-[#ecf2f9] dark:bg-[#21273e] text-[#222d33] dark:text-white hover:opacity-90 cursor-pointer"
              >
                <i className="bi bi-google me-2" />
                Google
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="py-2 text-sm font-medium rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-[#ecf2f9] dark:bg-[#21273e] text-[#222d33] dark:text-white hover:opacity-90 cursor-pointer"
              >
                <i className="bi bi-github me-2" />
                Github
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-[#6d6b77] dark:text-[#c5c8d8] mt-6">
          Not a member?{' '}
          <Link to="/signup" className="text-[#2274a5] font-medium hover:underline">
            Start a 14 days free trial
          </Link>
        </p>
      </div>
    </div>
  );
}

const signupSlides = [
  {
    img: '/images/signup-testi3.jpg',
    quote:
      '"Switching to Silk Admin was a game-changer. The interface is clean, fast, and the customization saved us hours of development time."',
    author: 'Amelia Jenkins, CTO – WaveTech Inc.',
  },
  {
    img: '/images/signup-testi1.jpg',
    quote:
      '"We onboarded our entire team within minutes. The design feels premium, and performance is top-notch. Highly recommended!"',
    author: 'Marcus Lee, Product Manager – Nimalas Solutions',
  },
  {
    img: '/images/signup-testi2.jpg',
    quote:
      '"From startups to enterprise apps, Silk Admin delivers every time. It’s the admin theme I didn’t know I needed until I tried it."',
    author: 'Alex Nova, Founder – DevNest',
  },
];

export function SignupPage() {
  const navigate = useNavigate();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setSlide((p) => (p + 1) % signupSlides.length), 5000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen flex bg-white dark:bg-[#2b3047]">
      {/* Left Testimonial Slider matching Silk reference */}
      <div className="hidden lg:flex lg:w-[40%] xl:w-[42%] relative overflow-hidden bg-[#222d33] shrink-0">
        <div className="absolute top-7 inset-x-0 z-20 flex justify-center gap-2">
          {signupSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`w-3 h-3 rounded-full border border-white/70 transition-colors cursor-pointer ${
                i === slide ? 'bg-white' : 'bg-transparent'
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.3 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            <SafeImage
              src={signupSlides[slide].img}
              alt={signupSlides[slide].author}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
            <div className="absolute inset-x-8 bottom-10 z-10 text-white">
              <p className="text-lg italic leading-relaxed mb-4 text-white">
                {signupSlides[slide].quote}
              </p>
              <span className="text-sm font-semibold text-white">
                — {signupSlides[slide].author}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right Signup Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
        <div className="w-full max-w-lg">
          <Link to="/" className="inline-block mb-5">
            <SafeImage
              src="/images/logo-dark.png"
              alt="Silk"
              width={150}
              height={33}
              className="h-9 w-auto object-contain dark:brightness-0 dark:invert"
              fallbackText="SILK"
            />
          </Link>
          <h4 className="text-2xl font-semibold text-[#222d33] dark:text-white mb-7">
            Start your 14 days free trial now!
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="py-2.5 text-sm font-medium rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-[#ecf2f9] dark:bg-[#21273e] text-[#222d33] dark:text-white cursor-pointer"
            >
              <i className="bi bi-google me-2" /> Signup with Google
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="py-2.5 text-sm font-medium rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-[#ecf2f9] dark:bg-[#21273e] text-[#222d33] dark:text-white cursor-pointer"
            >
              <i className="bi bi-github me-2" /> Signup with Github
            </button>
          </div>

          <div className="relative border-t border-[#dee2e6] dark:border-[#3a405c] flex justify-center mb-6">
            <span className="bg-white dark:bg-[#2b3047] px-4 text-xs text-[#6d6b77] dark:text-[#c5c8d8] -mt-2.5">
              or Signup with
            </span>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#222d33] dark:text-white mb-1">First Name</label>
                <input
                  type="text"
                  required
                  className="w-full h-10 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#222d33] dark:text-white mb-1">Last Name</label>
                <input
                  type="text"
                  required
                  className="w-full h-10 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#222d33] dark:text-white mb-1">Email address</label>
              <input
                type="email"
                required
                className="w-full h-10 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#222d33] dark:text-white mb-1">Password</label>
              <input
                type="password"
                required
                className="w-full h-10 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 text-sm font-medium rounded-md btn-silk-primary cursor-pointer"
            >
              Sign Up
            </button>
          </form>

          <p className="text-center text-sm text-[#6d6b77] dark:text-[#c5c8d8] mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-[#2274a5] font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ecf2f9] dark:bg-[#25293c] px-5 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-6">
            <SafeImage
              src="/images/logo-dark.png"
              alt="Silk"
              width={130}
              height={33}
              className="h-8 w-auto object-contain mx-auto dark:brightness-0 dark:invert"
              fallbackText="SILK"
            />
          </Link>
          <h4 className="text-xl font-semibold text-[#222d33] dark:text-white mb-2">
            Forgot Password?
          </h4>
          <p className="text-sm text-[#6d6b77] dark:text-[#c5c8d8]">
            Enter your email address and we’ll send you a reset link.
          </p>
        </div>

        <div className="silk-card p-8">
          {sent ? (
            <div className="text-center space-y-4">
              <i className="bi bi-check-circle text-4xl text-[#32936f]" />
              <p className="text-sm text-[#222d33] dark:text-white">
                Password reset instructions have been sent to your inbox.
              </p>
              <Link to="/login" className="inline-block px-5 py-2 text-sm font-medium rounded-md btn-silk-primary">
                Back to Sign in
              </Link>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-[#222d33] dark:text-white mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="w-full h-10 px-3 text-sm rounded-md border border-[#dee2e6] dark:border-[#3a405c] bg-white dark:bg-[#21273e] text-[#222d33] dark:text-white"
                />
              </div>
              <button type="submit" className="w-full py-2.5 text-sm font-medium rounded-md btn-silk-primary cursor-pointer">
                Send Reset Link
              </button>
              <div className="text-center">
                <Link to="/login" className="text-sm text-[#2274a5] hover:underline">
                  Back to Login
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ecf2f9] dark:bg-[#25293c] p-6 text-center">
      <div className="max-w-md space-y-4">
        <h1 className="text-7xl font-bold text-[#2274a5] tabular-nums">404</h1>
        <h3 className="text-2xl font-semibold text-[#222d33] dark:text-white">Page Not Found</h3>
        <p className="text-sm text-[#6d6b77] dark:text-[#c5c8d8]">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link to="/" className="inline-flex items-center px-6 py-2.5 text-sm font-medium rounded-md btn-silk-primary">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export function MaintenancePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ecf2f9] dark:bg-[#25293c] p-6 text-center">
      <div className="max-w-lg space-y-4">
        <i className="bi bi-gear-wide-connected text-[6rem] text-[#2274a5] block leading-none" />
        <h1 className="text-4xl font-bold text-[#222d33] dark:text-white">Under Maintenance</h1>
        <p className="text-[15px] text-[#6d6b77] dark:text-[#c5c8d8]">
          We’re currently performing scheduled improvements to bring you a faster, smoother experience. Please check back shortly.
        </p>
        <Link to="/" className="inline-flex items-center px-6 py-2.5 text-sm font-medium rounded-md btn-silk-primary">
          Return Home
        </Link>
      </div>
    </div>
  );
}
