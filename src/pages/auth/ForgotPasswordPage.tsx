import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast.success('Password reset link sent! (Demo mode)');
  };

  return (
    <div className="min-h-screen bg-brand-ivory flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/"><img src="/urban-dhaaga-logo.png" alt="Urban Dhaagaa" className="h-20 w-auto mx-auto object-contain mb-4"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} /></Link>
          <h1 className="font-serif text-2xl font-bold text-brand-brown">Forgot Password</h1>
          <p className="text-brand-taupe text-sm mt-1">Enter your email to receive a reset link</p>
        </div>
        <div className="bg-white border border-brand-beige p-8">
          {sent ? (
            <div className="text-center">
              <div className="text-4xl mb-4">📧</div>
              <p className="text-brand-brown font-semibold mb-2">Check your email!</p>
              <p className="text-brand-taupe text-sm mb-4">We sent a password reset link to <strong>{email}</strong></p>
              <Link to="/login" className="text-brand-gold hover:underline text-sm">Back to Login</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-brand-brown mb-1">Email Address</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your registered email" required className="input-field" />
              </div>
              <button type="submit" className="w-full btn-primary py-3">Send Reset Link</button>
              <p className="text-center text-sm"><Link to="/login" className="text-brand-gold hover:underline">Back to Login</Link></p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
