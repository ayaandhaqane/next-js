'use client';

import { useState } from 'react';
import { submitForm } from './actions';

export default function FormsPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [errors, setErrors] = useState<{ password?: string }>({});
  const [success, setSuccess] = useState(false);
  const [greeting, setGreeting] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setSuccess(false);
    setGreeting('');

    // Validate password
    if (password && password.length < 6) {
      setErrors({ password: 'Password must be at least 6 characters long' });
      return;
    }

    // Submit form data
    await submitForm({ email, firstName, lastName });

    // Show success message
    setSuccess(true);

    // Show greeting if both names are provided
    if (firstName && lastName) {
      setGreeting(`Hello, ${firstName} ${lastName}!`);
    }

    // Reset form
    setEmail('');
    setPassword('');
    setFirstName('');
    setLastName('');
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Form Exercises</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block mb-1 font-medium">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            required
          />
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block mb-1 font-medium">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password}</p>
          )}
        </div>

        {/* First Name Field */}
        <div>
          <label htmlFor="firstName" className="block mb-1 font-medium">
            First Name
          </label>
          <input
            type="text"
            id="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>

        {/* Last Name Field */}
        <div>
          <label htmlFor="lastName" className="block mb-1 font-medium">
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Submit
        </button>
      </form>

      {success && (
        <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-md">
          Thanks for submitting!
        </div>
      )}

      {greeting && (
        <div className="mt-4 p-4 bg-blue-100 text-blue-800 rounded-md text-lg font-semibold">
          {greeting}
        </div>
      )}
    </div>
  );
}

