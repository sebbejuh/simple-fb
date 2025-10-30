'use client'
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const RegisterForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch('/api/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name, image }),
      headers: { 'Content-Type': 'application/json' },
    });

    const data = await res.json();

    if (res.ok) {
      alert('Registration successful');
      // Save login state after registration
      localStorage.setItem('user', JSON.stringify(data.user));
      // redirect to home
      router.push('/');
    } else {
      alert(data.error || 'Registration failed');
    }
  }

  return (
    <div className="flex items-center justify-center pt-6 bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
        <form onSubmit={handleSubmit} className='flex flex-col space-y-4'>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Image URL (optional)"
            value={image}
            onChange={e => setImage(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="bg-[#1877F2] text-white font-semibold py-2 rounded-md hover:bg-[#166FE5] transition cursor-pointer" type="submit">Register</button>
        </form>
        <div className="flex flex-col items-center mt-4 space-y-3">
          <a href="#" className="text-blue-600 text-sm hover:underline">
            Forgotten password?
          </a>
          <div className="w-full border-t border-gray-300"></div>
          <Link className='cursor-pointer bg-[#42B72A] text-white font-semibold py-2 px-4 rounded-md hover:bg-[#36A420] transition' href="/login">Already have an account?</Link>
        </div>
      </div>
    </div>
  );
}
export default RegisterForm;