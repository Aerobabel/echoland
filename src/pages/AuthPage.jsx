// src/pages/AuthPage.jsx
import React, { useState, useEffect } from 'react';
import { 
  useSignIn, 
  useSignUp, 
  useClerk,
  useSession
} from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const AuthPage = () => {
  const navigate = useNavigate();
  const { session } = useSession();
  const [activeTab, setActiveTab] = useState('signin');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [code, setCode] = useState('');
  const [method, setMethod] = useState('email');
  const [error, setError] = useState('');
  const [pendingVerification, setPendingVerification] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  
  const { signIn, isLoaded: signInLoaded } = useSignIn();
  const { signUp, isLoaded: signUpLoaded } = useSignUp();
  const { openGoogleOneTap } = useClerk();

  // Redirect if already signed in
  useEffect(() => {
    if (session) {
      navigate('/Avatars');
      //window.location.href = '/';
    }
  }, [session, navigate]);

  // Handle resend timer
  useEffect(() => {
    let timer;
    if (resendTimer > 0) {
      timer = setTimeout(() => {
        setResendTimer(resendTimer - 1);
      }, 1000);
    } else {
      setResendDisabled(false);
    }
    return () => clearTimeout(timer);
  }, [resendTimer]);

  const startResendTimer = () => {
    setResendTimer(30);
    setResendDisabled(true);
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      if (activeTab === 'signin') {
        // Create sign-in attempt
        const result = await signIn.create({ identifier: email });
        
        // Find email verification factor
        const emailFactor = result.supportedFirstFactors.find(
          f => f.strategy === 'email_code'
        );
        
        if (emailFactor) {
          // Prepare email verification
          await signIn.prepareFirstFactor({
            strategy: 'email_code',
            emailAddressId: emailFactor.emailAddressId
          });
          
          setPendingVerification({ type: 'signin', identifier: email });
          setVerifying(true);
          startResendTimer();
        } else {
          setError('Email verification not available');
        }
      } else {
        // Sign-up flow
        const result = await signUp.create({ emailAddress: email });
        
        // Prepare email verification
        await result.prepareEmailAddressVerification({ strategy: 'email_code' });
        
        setPendingVerification({ 
          type: 'signup', 
          identifier: email,
          signUp: result
        });
        setVerifying(true);
        startResendTimer();
      }
    } catch (err) {
      console.error('Email submit error:', err);
      
      // Handle specific errors
      if (err.errors?.[0]?.code === 'form_identifier_exists') {
        setError('An account with this email already exists. Please sign in.');
        setActiveTab('signin');
      } else {
        setError(err.errors?.[0]?.message || 'An error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      if (activeTab === 'signin') {
        // Create sign-in attempt
        const result = await signIn.create({ identifier: phone });
        
        // Find phone verification factor
        const phoneFactor = result.supportedFirstFactors.find(
          f => f.strategy === 'phone_code'
        );
        
        if (phoneFactor) {
          // Prepare phone verification
          await signIn.prepareFirstFactor({
            strategy: 'phone_code',
            phoneNumberId: phoneFactor.phone_number_id
          });
          
          setPendingVerification({ type: 'signin', identifier: phone });
          setVerifying(true);
          startResendTimer();
        } else {
          setError('Phone verification not available');
        }
      } else {
        // Sign-up flow
        const result = await signUp.create({ phoneNumber: phone });
        
        // Prepare phone verification
        await result.preparePhoneNumberVerification({ strategy: 'phone_code' });
        
        setPendingVerification({ 
          type: 'signup', 
          identifier: phone,
          signUp: result
        });
        setVerifying(true);
        startResendTimer();
      }
    } catch (err) {
      console.error('Phone submit error:', err);
      
      // Handle specific errors
      if (err.errors?.[0]?.code === 'form_identifier_exists') {
        setError('An account with this phone already exists. Please sign in.');
        setActiveTab('signin');
      } else {
        setError(err.errors?.[0]?.message || 'An error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      if (!pendingVerification) {
        setError('Verification session not found. Please start over.');
        setIsLoading(false);
        return;
      }
      
      if (pendingVerification.type === 'signin') {
        // Sign-in verification
        await signIn.attemptFirstFactor({
          strategy: method === 'email' ? 'email_code' : 'phone_code',
          code
        });
        
        // Complete sign-in
        await signIn.reload();
        
        if (signIn.status === 'complete') {
          // Clear state on successful verification
          setVerifying(false);
          setPendingVerification(null);
          setCode('');
          // Session will be set automatically, useEffect will redirect
        } else {
          setError('Sign-in failed. Please try again.');
        }
      } else {
        // Sign-up verification - use the stored signUp instance
        if (!pendingVerification.signUp) {
          throw new Error('SignUp instance not found');
        }
        
        if (method === 'email') {
          await pendingVerification.signUp.attemptEmailAddressVerification({ code });
        } else {
          await pendingVerification.signUp.attemptPhoneNumberVerification({ code });
        }
        
        // Complete sign-up
        if (pendingVerification.signUp.status === 'complete') {
          // Create session for new user
          const createdSession = await pendingVerification.signUp.createSession();
            window.location.assign('/');
          
          // Clear state on successful verification
          setVerifying(false);
          setPendingVerification(null);
          setCode('');
          // Redirect will happen automatically via session detection
        } else {
          setError('Sign-up failed. Please try again.');
        }
      }
    } catch (err) {
      console.error('Verification error:', err);
      
      // Handle specific errors
      if (err.errors?.[0]?.code === 'verification_expired') {
        setError('This code has expired. Please request a new one.');
      } else if (err.errors?.[0]?.code === 'verification_exists') {
        setError('This code has already been used. Please request a new one.');
      } else if (err.errors?.[0]?.code === 'form_code_incorrect') {
        setError('Incorrect verification code. Please try again.');
      } else {
        setError(err.errors?.[0]?.longMessage || 'Invalid verification code. Please try again.');
      }
      
      // Clear the code input on error
      setCode('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setError('');
    setIsLoading(true);
    
    try {
      if (!pendingVerification) {
        setError('No pending verification to resend');
        setIsLoading(false);
        return;
      }
      
      if (pendingVerification.type === 'signin') {
        if (method === 'email') {
          await signIn.prepareFirstFactor({
            strategy: 'email_code'
          });
        } else {
          await signIn.prepareFirstFactor({
            strategy: 'phone_code'
          });
        }
      } else {
        if (pendingVerification.signUp) {
          if (method === 'email') {
            await pendingVerification.signUp.prepareEmailAddressVerification();
          } else {
            await pendingVerification.signUp.preparePhoneNumberVerification();
          }
        } else {
          throw new Error('SignUp instance not available for resend');
        }
      }
      
      // Start the resend timer
      startResendTimer();
      setError('New code sent successfully!');
    } catch (err) {
      console.error('Resend error:', err);
      
      // Handle specific errors
      if (err.errors?.[0]?.code === 'verification_exists') {
        setError('This account is already verified. Please sign in.');
        // Reset verification state
        setVerifying(false);
        setPendingVerification(null);
      } else if (err.errors?.[0]?.code === 'rate_limit_exceeded') {
        setError('Too many attempts. Please wait before trying again.');
      } else {
        setError(err.errors?.[0]?.message || 'Failed to resend code. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading state while Clerk is initializing
  if (!signInLoaded || !signUpLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-700">Loading authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-center">
          <h1 className="text-2xl font-bold text-white">Avastate</h1>
          <p className="text-indigo-200 mt-1">
            {verifying ? 'Verify your account' : 'Connect with AI personalities'}
          </p>
        </div>
        
        {/* Tabs */}
        {!verifying && (
          <div className="flex border-b">
            <button
              className={`flex-1 py-4 font-medium ${
                activeTab === 'signin'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-500'
              }`}
              onClick={() => setActiveTab('signin')}
              disabled={isLoading}
            >
              Sign In
            </button>
            <button
              className={`flex-1 py-4 font-medium ${
                activeTab === 'signup'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-500'
              }`}
              onClick={() => setActiveTab('signup')}
              disabled={isLoading}
            >
              Sign Up
            </button>
          </div>
        )}
        
        <div className="p-6">
          {/* Google Sign-In */}
          {!verifying && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 rounded-lg py-3 px-4 text-gray-700 font-medium shadow-sm hover:bg-gray-50 transition-colors disabled:opacity-50"
              onClick={() => openGoogleOneTap({ redirectUrl: '/' })}
              disabled={isLoading}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </motion.button>
          )}
          
          {/* Divider */}
          {!verifying && (
            <div className="relative flex items-center py-6">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="flex-shrink mx-4 text-gray-500">or</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>
          )}
          
          {/* Verification Form */}
          {verifying ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <p className="text-gray-700 text-center">
                We sent a 6-digit code to your {method === 'email' ? 'email' : 'phone'}
                <br />
                <span className="font-medium">
                  {pendingVerification?.identifier || (method === 'email' ? email : phone)}
                </span>
              </p>
              
              <form onSubmit={handleVerify} className="space-y-4">
                <div>
                  <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-1">
                    Verification Code
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      id="code"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="flex-1 block w-full rounded-lg border border-gray-300 px-4 py-3 text-lg text-center focus:border-indigo-500 focus:ring-indigo-500"
                      placeholder="123456"
                      maxLength={6}
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>
                
                {error && (
                  <div className={`text-sm text-center py-2 ${error.includes('successfully') ? 'text-green-600' : 'text-red-500'}`}>
                    {error}
                  </div>
                )}
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg font-medium shadow-md hover:bg-indigo-700 transition-colors disabled:opacity-50"
                  disabled={isLoading || code.length < 6}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Verifying...
                    </div>
                  ) : (
                    'Verify Account'
                  )}
                </motion.button>
                
                <div className="text-center mt-4">
                  <button
                    type="button"
                    onClick={handleResend}
                    className={`text-indigo-600 text-sm font-medium hover:text-indigo-800 ${resendDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    disabled={resendDisabled || isLoading}
                  >
                    {resendDisabled ? `Resend in ${resendTimer}s` : 'Resend Code'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setVerifying(false);
                      setPendingVerification(null);
                      setCode('');
                    }}
                    className="block text-gray-600 text-sm font-medium mt-2 hover:text-gray-800 disabled:opacity-50"
                    disabled={isLoading}
                  >
                    Change {method === 'email' ? 'email' : 'phone'}
                  </button>
                </div>
              </form>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {/* Method Toggle */}
              <div className="flex rounded-lg bg-gray-100 p-1">
                <button
                  type="button"
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium ${
                    method === 'email'
                      ? 'bg-white shadow text-indigo-600'
                      : 'text-gray-700 hover:text-gray-900'
                  }`}
                  onClick={() => setMethod('email')}
                  disabled={isLoading}
                >
                  Email
                </button>
                <button
                  type="button"
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium ${
                    method === 'phone'
                      ? 'bg-white shadow text-indigo-600'
                      : 'text-gray-700 hover:text-gray-900'
                  }`}
                  onClick={() => setMethod('phone')}
                  disabled={isLoading}
                >
                  Phone
                </button>
              </div>
              
              {/* Email Form */}
              {method === 'email' && (
                <motion.form 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handleEmailSubmit}
                  className="space-y-4"
                >
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:ring-indigo-500 disabled:opacity-50"
                      placeholder="your@email.com"
                      required
                      disabled={isLoading}
                    />
                  </div>
                  
                  {error && (
                    <div className="text-red-500 text-sm py-2">{error}</div>
                  )}
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg font-medium shadow-md hover:bg-indigo-700 transition-colors disabled:opacity-50"
                    disabled={isLoading || !email}
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      activeTab === 'signin' ? 'Sign In with Email' : 'Sign Up with Email'
                    )}
                  </motion.button>
                </motion.form>
              )}
              
              {/* Phone Form */}
              {method === 'phone' && (
                <motion.form 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handlePhoneSubmit}
                  className="space-y-4"
                >
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="block w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:ring-indigo-500 disabled:opacity-50"
                      placeholder="+1 (555) 123-4567"
                      required
                      disabled={isLoading}
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      We'll send a verification code to your phone
                    </p>
                  </div>
                  
                  {error && (
                    <div className="text-red-500 text-sm py-2">{error}</div>
                  )}
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg font-medium shadow-md hover:bg-indigo-700 transition-colors disabled:opacity-50"
                    disabled={isLoading || !phone}
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      activeTab === 'signin' ? 'Sign In with Phone' : 'Sign Up with Phone'
                    )}
                  </motion.button>
                </motion.form>
              )}
            </div>
          )}
          
          {/* Footer */}
          <div className="mt-6 text-center text-sm text-gray-600">
            {activeTab === 'signin' ? (
              <p>
                Don't have an account?{' '}
                <button
                  type="button"
                  className="font-medium text-indigo-600 hover:text-indigo-500 disabled:opacity-50"
                  onClick={() => setActiveTab('signup')}
                  disabled={isLoading}
                >
                  Sign up
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  type="button"
                  className="font-medium text-indigo-600 hover:text-indigo-500 disabled:opacity-50"
                  onClick={() => setActiveTab('signin')}
                  disabled={isLoading}
                >
                  Sign in
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;