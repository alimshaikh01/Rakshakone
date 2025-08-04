import React, { useState } from 'react';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth } from '../firebase'; 

function Login() {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);

  const setupRecaptcha = () => {
    window.recaptchaVerifier = new RecaptchaVerifier('recaptcha-container', {
      'size': 'invisible',
      'callback': (response) => {
        console.log('reCAPTCHA resolved');
      },
      'expired-callback': () => {
        console.log('reCAPTCHA expired');
      }
    });
  };

  const handleSendOtp = async () => {
    if (!phone || !name) {
      alert('Please enter your name and phone number.');
      return;
    }

    setupRecaptcha();

    const appVerifier = window.recaptchaVerifier;
    const formattedPhone = '+91' + phone;

    try {
      const result = await signInWithPhoneNumber(auth, formattedPhone, appVerifier);
      setConfirmationResult(result);
      alert('OTP sent successfully!');
    } catch (error) {
      console.error('OTP send failed:', error);
      alert('Failed to send OTP. Please try again.');
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || !confirmationResult) {
      alert('Please enter OTP');
      return;
    }

    try {
      await confirmationResult.confirm(otp);
      alert('Welcome, {name}! login successful.');
      // Aage ka logic yahan likho (e.g. redirect or store user info)
    } catch (error) {
      console.error('OTP verification failed:', error);
      alert('Invalid OTP. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Login to RakshakOne</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mb-4 w-full px-4 py-2 border rounded"
        />

        <input
          type="text"
          placeholder="Phone number (e.g. 9123456789)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mb-4 w-full px-4 py-2 border rounded"
        />

        <button
          onClick={handleSendOtp}
          className="w-full bg-blue-600 text-white py-2 rounded mb-4"
        >
          Send OTP
        </button>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="mb-4 w-full px-4 py-2 border rounded"
        />

        <button
          onClick={handleVerifyOtp}
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          Verify OTP
        </button>

        {/* Hidden reCAPTCHA container */}
        <div id="recaptcha-container"></div>
      </div>
    </div>
  );
}

export default Login;