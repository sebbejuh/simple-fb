'use client';
import { useRouter } from 'next/navigation';

const NavBar = () => {
  const router = useRouter();

  function handleLogout() {
    // Clears login state from local storage
    localStorage.removeItem('user');

    // Redirects to login
    router.push('/login');
  }

  return (
    <nav
      className="fixed top-0 z-10 border-b border-zinc-400 px-5 py-3 w-full bg-white"
    >
      <div className='flex justify-end'>
        <button
          onClick={handleLogout}
          className="text-black hover:underline cursor-pointer"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
