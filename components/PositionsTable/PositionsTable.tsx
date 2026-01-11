"use client"
import React from 'react'
import Image from 'next/image'
import { useState } from 'react'
import { table } from 'console'


const PositionsTable = () => {
    const [tableOption, setTableOption] = useState('Positions');

  return (
    <div className="PositionTable w-full border-2 border-gray-200 mt-3 mr-3 py-3 rounded-3xl overflow-y-auto">
       <div className="flex flex-col md:flex-row justify-between items-center mx-7 mb-3">
            <div className="tableBtns text-sm text-gray-800 font-semibold border-2 border-gray-300 rounded-full">
                <button onClick={() => setTableOption('Positions')} className={`border-r-2 border-gray-300 py-1 px-2.5 cursor-pointer rounded-l-full ${tableOption === 'Positions' ? 'bg-gray-700 text-white' : ''}`}>Positions</button>
                <button onClick={() => setTableOption('Orders')} className={`border-r-2 border-gray-300 py-1 px-2.5 cursor-pointer ${tableOption === 'Orders' ? 'bg-gray-700 text-white' : ''}`}>Orders</button>
                <button onClick={() => setTableOption('Trades')} className={`border-gray-300 py-1 px-2.5 cursor-pointer rounded-r-full ${tableOption === 'Trades' ? 'bg-gray-700 text-white' : ''}`}>Trades</button>
            </div>
            <div className="search md:w-[30%] mt-3 flex justify-center items-center border-2 border-gray-400 rounded-full ">
                <Image src="/search1.png" alt="search" width={40} height={40} className='w-12 h-6 px-3'/>
                <input type="text" placeholder="Search" className="w-full outline-none px-2 py-1" />
            </div>
        </div>
        {/* Table */}
        {tableOption === 'Positions' && (
            // Positions Table
        <table className="Positions w-full border-t border-gray-400">
            <thead>
                <tr className="text-xs text-gray-500 border-b border-gray-400">
                    <th className="text-left py-2 pl-7 pr-20">Transaction</th>
                    <th className="text-left py-2 px-2">Size</th>
                    <th className="text-left py-2 px-2">Entry price</th>
                    <th className="text-left py-2 px-2">Market price</th>
                    <th className="text-left py-2 px-2">Realized Pnl</th>
                    <th className="text-left py-2 px-2">Unrealized Pnl</th>
                </tr>
            </thead>
            <tbody>
                <tr className='text-xs font-semibold border-b border-gray-400'>
                    <td className='flex items-center text-sm font-semibold text-gray-800 text-left py-2 pl-7 pr-20'>
                        <span className="rounded-full flex justify-center items-center w-7 h-7 bg-green-200 mr-2">
                            <Image src="/up.png" alt="up" width={15} height={15}/>
                        </span>
                        BTC/USDT
                    </td>
                    <td className='text-left py-2 px-2 text-green-500'>20</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2 text-green-500'>+$650</td>
                    <td className='text-left py-2 px-2 text-green-500'>+$480</td>
                </tr>
               <tr className='text-xs font-semibold border-b border-gray-400'>
                    <td className='text-sm flex items-center font-semibold text-gray-800 text-left py-2 pl-7 pr-20'>
                        <span className="rounded-full flex justify-center items-center w-7 h-7 bg-red-200 mr-2">
                            <Image src="/down.png" alt="up" width={15} height={15}/>
                        </span>
                        ETH/USDT
                    </td>
                    <td className='text-left py-2 px-2 text-red-500'>12</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2 text-red-500'>-$650</td>
                    <td className='text-left py-2 px-2 text-red-500'>-$480</td>
                </tr>
                <tr className='text-xs font-semibold border-b border-gray-400'>
                    <td className='text-sm flex items-center font-semibold text-gray-800 text-left py-2 pl-7 pr-20'>
                        <span className="rounded-full flex justify-center items-center w-7 h-7 bg-green-200 mr-2">
                           <Image src="/up.png" alt="up" width={15} height={15}/>
                        </span>
                        BNB/USDT
                    </td>
                    <td className='text-left py-2 px-2 text-green-500'>22</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2 text-green-500'>+$650</td>
                    <td className='text-left py-2 px-2 text-green-500'>+$480</td>
                </tr>
            </tbody>
        </table>
        )}

        {tableOption === 'Orders' && (
            // Orders Table
             <table className="Orders w-full border-t border-gray-400">
            <thead>
                <tr className="text-xs text-gray-500 border-b border-gray-400">
                    <th className="text-left py-2 pl-7 pr-20">Transaction</th>
                    <th className="text-left py-2 px-2">Side</th>
                    <th className="text-left py-2 px-2">Quantity</th>
                    <th className="text-left py-2 px-2">Price</th>
                    <th className="text-left py-2 px-2">Status</th>
                    <th className="text-left py-2 px-2">Time</th>
                </tr>
            </thead>
           <tbody>
               <tr className='text-xs font-semibold border-b border-gray-400'>
                    <td className='text-sm flex items-center font-semibold text-gray-800 text-left py-2 pl-7 pr-20'>
                        <span className="rounded-full flex justify-center items-center w-7 h-7 bg-red-200 mr-2">
                            <Image src="/down.png" alt="up" width={15} height={15}/>
                        </span>
                        ETH/USDT
                    </td>
                    <td className='text-left py-2 px-2 text-red-500'>12</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2 text-red-500'>-$650</td>
                    <td className='text-left py-2 px-2 text-red-500'>-$480</td>
                </tr>
                <tr className='text-xs font-semibold border-b border-gray-400'>
                    <td className='flex items-center text-sm font-semibold text-gray-800 text-left py-2 pl-7 pr-20'>
                        <span className="rounded-full flex justify-center items-center w-7 h-7 bg-green-200 mr-2">
                            <Image src="/up.png" alt="up" width={15} height={15}/>
                        </span>
                        BTC/USDT
                    </td>
                    <td className='text-left py-2 px-2 text-green-500'>20</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2 text-green-500'>+$650</td>
                    <td className='text-left py-2 px-2 text-green-500'>+$480</td>
                </tr>
                <tr className='text-xs font-semibold border-b border-gray-400'>
                    <td className='text-sm flex items-center font-semibold text-gray-800 text-left py-2 pl-7 pr-20'>
                        <span className="rounded-full flex justify-center items-center w-7 h-7 bg-green-200 mr-2">
                           <Image src="/up.png" alt="up" width={15} height={15}/>
                        </span>
                        BNB/USDT
                    </td>
                    <td className='text-left py-2 px-2 text-green-500'>22</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2 text-green-500'>+$650</td>
                    <td className='text-left py-2 px-2 text-green-500'>+$480</td>
                </tr>
            </tbody>
        </table>
        )}

        {tableOption === 'Trades' && (
            // Trades Table
             <table className="Trades w-full border-t border-gray-400">
            <thead>
                <tr className="text-xs text-gray-500 border-b border-gray-400">
                    <th className="text-left py-2 pl-7 pr-20">Transaction</th>
                    <th className="text-left py-2 px-2">Side</th>
                    <th className="text-left py-2 px-2">Quantity</th>
                    <th className="text-left py-2 px-2">Price</th>
                    <th className="text-left py-2 px-2">Time</th>
                    <th className="text-left py-2 px-2">Pnl</th>
                </tr>
            </thead>
           <tbody>
                <tr className='text-xs font-semibold border-b border-gray-400'>
                    <td className='flex items-center text-sm font-semibold text-gray-800 text-left py-2 pl-7 pr-20'>
                        <span className="rounded-full flex justify-center items-center w-7 h-7 bg-green-200 mr-2">
                            <Image src="/up.png" alt="up" width={15} height={15}/>
                        </span>
                        BTC/USDT
                    </td>
                    <td className='text-left py-2 px-2 text-green-500'>20</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2 text-green-500'>+$650</td>
                    <td className='text-left py-2 px-2 text-green-500'>+$480</td>
                </tr>
                <tr className='text-xs font-semibold border-b border-gray-400'>
                    <td className='text-sm flex items-center font-semibold text-gray-800 text-left py-2 pl-7 pr-20'>
                        <span className="rounded-full flex justify-center items-center w-7 h-7 bg-green-200 mr-2">
                           <Image src="/up.png" alt="up" width={15} height={15}/>
                        </span>
                        BNB/USDT
                    </td>
                    <td className='text-left py-2 px-2 text-green-500'>22</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2 text-green-500'>+$650</td>
                    <td className='text-left py-2 px-2 text-green-500'>+$480</td>
                </tr>
               <tr className='text-xs font-semibold border-b border-gray-400'>
                    <td className='text-sm flex items-center font-semibold text-gray-800 text-left py-2 pl-7 pr-20'>
                        <span className="rounded-full flex justify-center items-center w-7 h-7 bg-red-200 mr-2">
                            <Image src="/down.png" alt="up" width={15} height={15}/>
                        </span>
                        ETH/USDT
                    </td>
                    <td className='text-left py-2 px-2 text-red-500'>12</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2'>$42560</td>
                    <td className='text-left py-2 px-2 text-red-500'>-$650</td>
                    <td className='text-left py-2 px-2 text-red-500'>-$480</td>
                </tr>
            </tbody>
        </table>
        )}
    </div>
  )
}

export default PositionsTable
