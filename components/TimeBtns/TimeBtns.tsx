"use client"

export default function TimeBtns() {
  return (
    <div>
       <div className="timeBtns text-xs text-gray-700 font-semibold border border-gray-400 rounded-full">
            <button className='border-r bg-gray-600 text-white border-gray-400 py-1 px-2 cursor-pointer hover:bg-gray-600 rounded-l-full'>1m</button>
            <button className='border-r border-gray-400 py-1 px-2 cursor-pointer hover:bg-gray-200'>5m</button>
            <button className='border-r border-gray-400 py-1 px-2 cursor-pointer hover:bg-gray-200'>1D</button>
            <button className='py-1 px-2 cursor-pointer hover:bg-gray-200 rounded-r-full'>1W</button>
        </div>
    </div>
  )
}
