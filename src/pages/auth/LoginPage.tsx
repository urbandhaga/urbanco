import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';
  const { login } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) navigate(redirect);
  };

  return (
    <div className="min-h-screen bg-brand-ivory flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/">
            <img src="/urban-dhaaga-logo.png" alt="Urban Dhaagaa" className="h-20 w-auto mx-auto object-contain mb-4"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          </Link>
          <h1 className="font-serif text-2xl font-bold text-brand-brown">Welcome Back</h1>
          <p className="text-brand-taupe text-sm mt-1">Login to your Urban Dhaagaa account</p>
        </div>

        <div className="bg-white border border-brand-beige p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-brand-brown mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="input-field"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <label className="block text-sm font-semibold text-brand-brown">Password</label>
                <Link to="/forgot-password" className="text-xs text-brand-gold hover:underline">Forgot Password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="input-field pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-taupe"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 disabled:opacity-70"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* Demo customer credentials */}
          <div className="mt-5 p-3 bg-brand-cream border border-brand-beige text-xs text-brand-taupe">
            <p className="font-semibold text-brand-brown mb-1">Demo Customer Account:</p>
            <p>Email: demo@urbandhaagaa.com · Password: demo123</p>
          </div>

          <p className="text-center text-sm text-brand-taupe mt-5">
            Don't have an account?{' '}
            <Link to="/register" className="text-brand-gold font-semibold hover:underline">Register Now</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
