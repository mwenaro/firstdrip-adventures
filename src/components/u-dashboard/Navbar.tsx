"use client";

import Image from "next/image"
import { useState, useRef, useEffect } from "react";

const Navbar = () => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement | null>(null);
  const userRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setUserOpen(false);
    }
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className='flex items-center justify-between p-4'>
      {/* SEARCH BAR */}
      <div className='hidden md:flex items-center gap-2 text-xs rounded-full ring-[1.5px] ring-gray-300 px-2'>
        <Image src="/u-dashboard/search.png" alt="" width={14} height={14}/>
        <input type="text" placeholder="Search..." className="w-[200px] p-2 bg-transparent outline-none"/>
      </div>

      {/* ICONS AND USER */}
      <div className='flex items-center gap-4 justify-end w-full'>
        <div className='hidden md:flex items-center gap-4'>
          <button className='bg-white rounded-full w-9 h-9 flex items-center justify-center cursor-pointer' aria-label="messages">
            <Image src="/u-dashboard/message.png" alt="" width={18} height={18}/>
          </button>

          <div className='relative' ref={notifRef}>
            <button onClick={() => setNotifOpen((s) => !s)} className='bg-white rounded-full w-9 h-9 flex items-center justify-center cursor-pointer relative' aria-label="notifications">
              <Image src="/u-dashboard/announcement.png" alt="" width={18} height={18}/>
              <span className='absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center bg-red-500 text-white rounded-full text-[10px]'>3</span>
            </button>
            {notifOpen && (
              <div className='absolute right-0 mt-2 w-72 bg-white text-slate-700 rounded shadow-lg ring-1 ring-black/5 z-50'>
                <div className='p-3 border-b'>
                  <div className='font-medium'>Notifications</div>
                </div>
                <div className='max-h-56 overflow-auto'>
                  <a className='block px-3 py-2 hover:bg-slate-50'>New booking received</a>
                  <a className='block px-3 py-2 hover:bg-slate-50'>Payment succeeded</a>
                  <a className='block px-3 py-2 hover:bg-slate-50'>New message from client</a>
                </div>
                <div className='p-2 border-t text-center text-sm'>
                  <a className='text-indigo-600 hover:underline'>View all</a>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className='flex items-center gap-3' ref={userRef}>
          <div className='hidden md:flex flex-col'>
            <span className="text-sm leading-4 font-medium">John Doe</span>
            <span className="text-[11px] text-gray-500">Admin</span>
          </div>

          <button onClick={() => setUserOpen((s) => !s)} className='relative'>
            <Image src="/u-dashboard/avatar.png" alt="" width={40} height={40} className="rounded-full"/>
          </button>

          {userOpen && (
            <div className='absolute right-4 mt-2 w-44 bg-white text-slate-700 rounded shadow-lg ring-1 ring-black/5 z-50'>
              <a className='block px-4 py-2 hover:bg-slate-50'>Profile</a>
              <a className='block px-4 py-2 hover:bg-slate-50'>Settings</a>
              <a className='block px-4 py-2 hover:bg-slate-50'>Logout</a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Navbar