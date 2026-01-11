"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'


const Header = () => {

  return (
    <header className="Header flex justify-between items-center mx-3 mt-2 md:px-7 h-15 border-2 border-gray-100 bg-slate-50 rounded-2xl">
      <Link href={"/"}>
        <div className="left">
          <Image src="/NumatixTradeLogo.png" alt="NumatixTradeLogo" height={150} width={150}/>
        </div>
      </Link>
      <div className="right flex jusify-center items-center gap-3">
        <button className="LiveTrading h-8 flex justigy-cenetr items-center gap-2 text-xs border-2 border-gray-300 rounded-2xl px-3 cursor-pointer hover:bg-gray-200">
          <div className="h-1.5 w-1.5 bg-green-400 rounded-full"></div>
          <span className="font-semibold">Live trading</span>
          <Image src="/UpDownArrow.png" alt="UpDownArrow" height={15} width={15}/>
        </button>
       <button className="h-8 w-8 flex justify-center items-center border-2 border-gray-300 rounded-full cursor-pointer hover:bg-gray-200">
        <Image src="/Light.png" alt="LightTheme" height={18} width={18}/>
       </button>
       <button className="h-8 w-8 flex justify-center items-center border-2 border-gray-300 rounded-full cursor-pointer hover:bg-gray-200">
        <Image src="/Notification.png" alt="Notification" height={15} width={15}/>
       </button>
       <Link href="/settings">
       <button className="h-8 w-8 flex justify-center items-center border-2 border-gray-300 rounded-full cursor-pointer hover:bg-gray-200">
          <Image className="rounded-full h-5 w-5" src="/pfp.jpg" alt="pfp" width={50} height={50}/>
       </button>
       </Link>
      </div>
    </header>
  )
}

export default Header
