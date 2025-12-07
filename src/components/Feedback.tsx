import { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function Feedback() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const { error } = await supabase.from('feedback').insert([
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
      ]);

      if (error) throw error;

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to submit feedback. Please try again.');
      console.error('Error submitting feedback:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-2xl w-full">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-green-500 font-mono glitch-text">
          &lt; FEEDBACK /&gt;
        </h2>

        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg blur opacity-25 animate-pulse"></div>

          <div className="relative bg-black border-2 border-green-500 rounded-lg overflow-hidden shadow-2xl shadow-green-500/50">
            <div className="bg-green-900/20 border-b-2 border-green-500 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                </div>
                <span className="text-green-500 font-mono text-sm">ACCESS_PANEL.exe</span>
              </div>
            </div>

            {status === 'success' ? (
              <div className="p-12 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="p-4 bg-green-500/20 border-2 border-green-500 rounded-full">
                    <CheckCircle className="w-16 h-16 text-green-500" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-green-500 font-mono mb-4">
                  ACCESS GRANTED
                </h3>
                <p className="text-green-400 font-mono">
                  Your feedback has been successfully recorded.
                </p>
                <div className="mt-8 flex justify-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-2 h-2 bg-green-500 rounded-full animate-pulse"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    ></div>
                  ))}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8">
                <div className="mb-6">
                  <label className="block text-green-500 font-mono text-sm mb-2">
                    &gt; NAME:
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border-2 border-green-500/50 text-green-400 px-4 py-3 font-mono focus:border-green-500 focus:outline-none transition-all duration-300"
                    placeholder="Enter your name..."
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-green-500 font-mono text-sm mb-2">
                    &gt; EMAIL:
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border-2 border-green-500/50 text-green-400 px-4 py-3 font-mono focus:border-green-500 focus:outline-none transition-all duration-300"
                    placeholder="Enter your email..."
                  />
                </div>

                <div className="mb-8">
                  <label className="block text-green-500 font-mono text-sm mb-2">
                    &gt; MESSAGE:
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-black border-2 border-green-500/50 text-green-400 px-4 py-3 font-mono focus:border-green-500 focus:outline-none transition-all duration-300 resize-none"
                    placeholder="Enter your message..."
                  ></textarea>
                </div>

                {status === 'error' && (
                  <div className="mb-6 p-4 bg-red-500/10 border-2 border-red-500 rounded flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <span className="text-red-400 font-mono text-sm">{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="group relative w-full py-4 bg-green-500 border-2 border-green-400 text-black font-mono text-lg font-bold overflow-hidden transition-all duration-300 hover:bg-green-400 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="relative flex items-center justify-center gap-3">
                    <Send className="w-5 h-5" />
                    {status === 'loading' ? 'TRANSMITTING...' : 'SUBMIT FEEDBACK'}
                  </span>
                  {status !== 'loading' && (
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
