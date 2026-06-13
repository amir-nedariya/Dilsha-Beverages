"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleMobileChange = (e) => {
    const val = e.target.value;
    // If it's only numbers, limit to 10 digits
    if (/^\d+$/.test(val) && val.length > 10) {
      return;
    }
    setMobile(val);
    setError(''); // clear error when typing
  };

  useEffect(() => {
    if (localStorage.getItem('token')) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const isPhone = /^\d+$/.test(mobile);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mobile);

    if (isPhone && mobile.length !== 10) {
      setError('Phone number must be exactly 10 digits.');
      return;
    }

    if (!isPhone && !isEmail) {
      setError('Please enter a valid 10-digit number or email address.');
      return;
    }

    if (mobile === '9999999999' && password === '123456') {
      localStorage.setItem('token', 'authenticated_user_token');
      router.push('/dashboard');
    } else {
      setError('Invalid credentials. Use 9999999999 and 123456.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f1f4f9] p-4">
      <div className="bg-white border border-[#eaedf3] rounded-xl p-10 w-full max-w-[440px] shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        
        {/* Header Section */}
        <div className="flex items-center gap-5 mb-8">
          <div 
            className="w-[60px] h-[60px] rounded-[14px] flex items-center justify-center shadow-lg"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white"/>
              <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <h1 className="text-[#1e2a52] text-[1.4rem] font-bold m-0 mb-1">Welcome Back</h1>
            <p className="text-[#828a9a] text-[0.95rem] m-0">Login to your account</p>
          </div>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          
          {error && (
            <div className="text-red-500 text-sm bg-red-50 p-3 rounded-md border border-red-400">
              {error}
            </div>
          )}

          {/* Email/Phone Input */}
          <div className="flex flex-col gap-2">
            <label htmlFor="mobile" className="flex items-center gap-2 text-[#1e2a52] text-[0.9rem] font-semibold">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              Email or Phone Number
            </label>
            <input
              id="mobile"
              type="text"
              className="bg-white border border-[#e2e8f0] px-4 py-[0.85rem] rounded-md text-[#1e2a52] text-[0.95rem] outline-none transition-colors duration-200 focus:border-[#2b3b8c] w-full placeholder:text-[#b0b6c4] placeholder:font-normal"
              placeholder="Enter email or phone number"
              value={mobile}
              onChange={handleMobileChange}
              required
            />
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="flex items-center gap-2 text-[#1e2a52] text-[0.9rem] font-semibold">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              Password
            </label>
            <div className="relative flex items-center">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                className="bg-white border border-[#e2e8f0] px-4 py-[0.85rem] pr-12 rounded-md text-[#1e2a52] text-[0.95rem] outline-none transition-colors duration-200 focus:border-[#2b3b8c] w-full placeholder:text-[#b0b6c4] placeholder:font-normal"
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                required
              />
              <button 
                type="button" 
                className="absolute right-4 text-[#1e2a52] flex items-center justify-center bg-transparent border-none p-0 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="text-white py-[0.85rem] rounded-md text-base font-semibold transition-all duration-200 mt-4 flex items-center justify-center border-none cursor-pointer hover:-translate-y-0.5 hover:shadow-lg hover:opacity-90"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
            Login
          </button>
        </form>

      </div>
    </div>
  );
}
