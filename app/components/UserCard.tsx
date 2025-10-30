'use client';

import { useState } from 'react';
// import Image from 'next/image';

interface User {
  id: number;
  email: string;
  name: string;
  image?: string;
}

const UserCard = ({ user }: { user: User }) => {
  return (
    <div className="flex space-x-3">
      {user?.image ? (
        <img
          src={user.image}
          alt={user.name}
          className="w-13 h-13 rounded-full object-cover"
        />
      ) : (
        <div className="w-13 h-13 rounded-full bg-gray-300" />
      )}
      <div className='min-h-full flex flex-grow items-top'>
        <span className="font-medium text-gray-800">
          {user ? user.name : 'Guest'}
        </span>
      </div>
    </div>
  );
}

export default UserCard