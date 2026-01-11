"use client"

import Image from 'next/image'
import { useState } from 'react'
import { useBinanceAPI } from '@/hooks/useBinanceAPI'

type OrderPanelProps = {
    price: number;
    symbol: string;
}

const OrderPanel = ({ price, symbol }: OrderPanelProps) => {
    symbol = symbol.slice(0,3)
    const { placeMarketOrder } = useBinanceAPI();

    const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [orderType, setOrderType] = useState('Market');
  const [buyOrSell, setBuyOrSell] = useState('Buy');
//   Hook cantaining Quantity given by user
  const [quantity, setQuantity] = useState('')

//   Calculating total price
  const q = Number(quantity);
  let total  = q && price ? (q * price).toFixed(2) : '0.00';

  const handleOrder = async () => {
    setMessage("");
    const qty = Number(quantity);
    if(!qty || qty <= 0) {
        setMessage("Invalid quantity");
        return;
    }
    try {
        setLoading(true);
        const res = await placeMarketOrder("BTCUSDT", buyOrSell.toUpperCase() as "BUY" | "SELL", qty);
        setMessage(`Order placed successfully. Order ID: ${res.orderId}`);
        setQuantity('');
    } catch (error: any) {
        setMessage("Binance blocks browser-based order requests (CORS). See README.md for details.");
    } finally {
        setLoading(false);
    }
  };


  return (
    <div className="md:h-[90vh] md:w-[30%] w-full flex-col justify-center items-center md:px-3 py-2">
        <h2 className="text-xl font-semibold ml-5 mb-5">Portfolio</h2>
        <div className="top px-7 py-4 border-2 border-gray-200 rounded-3xl">
            <button onClick={() => setBuyOrSell('Buy')} className={`text-gray-700 text-sm font-semibold py-1 px-3.5 border-r-1 border-2 border-gray-300 rounded-l-full cursor-pointer ${buyOrSell === 'Buy' ? 'bg-black text-white' :''}`}>BUY</button>
            <button onClick={() => setBuyOrSell('Sell')} className={`text-gray-700 text-sm font-semibold py-1 px-3.5 border-l-1 border-2 border-gray-300 rounded-r-full cursor-pointer ${buyOrSell === 'Sell' ? 'bg-black text-white' :''}`}>SELL</button>
            {/* BUY & SELL Data */}
            {buyOrSell === 'Buy' ? (
              // BUY Data
            <div className="BuyData my-3 border-b-3 border-gray-300">
                <div className="btns flex border-b-3 border-gray-300 gap-5">
                    <button onClick={() => setOrderType('Limit')}  className={`${orderType === 'Limit' ? 'border-b-4 border-purple-500 text-xs text-gray-500 font-semibold' :'text-xs text-gray-500 font-semibold'} py-0.5 cursor-pointer`}>Limit</button>
                    <button onClick={() => setOrderType('Market')} className={`${orderType === 'Market' ? 'border-b-4 border-purple-500 text-xs text-gray-500 font-semibold' :'text-xs text-gray-500 font-semibold'} py-0.5 cursor-pointer`}>Market</button>
                    <button onClick={() => setOrderType('Stop Market')}  className={`${orderType === 'Stop Market' ? 'border-b-4 border-purple-500 text-xs text-gray-500 font-semibold' :'text-xs text-gray-500 font-semibold'} py-0.5 cursor-pointer`}>Stop Market</button>
                </div>
                {/* Market Order */}
                {orderType === 'Market' && (
                <div className="MarketOrder mt-3">
                    <h3 className="text-sm text-gray-600 font-semibold">Market price</h3>
                    <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                        <input type="text" value={price ?? ""} readOnly className='MarketPrice w-full py-1 outline-none'/>
                        <span className="">USDT</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                        <div className="Quantity">
                            <h3 className="text-sm text-gray-600 font-semibold">Quantity</h3>
                            <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                              <input type="text" value={quantity} onChange={(e) => setQuantity(e.target.value)} className='Quantity w-full py-1 outline-none'/>
                              <span className="">{symbol}</span>
                            </div>
                        </div>
                        <div className="Total">
                             <h3 className="text-sm text-gray-600 font-semibold">Total</h3>
                             <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                                <input type="text" value={total} readOnly className='w-full py-1 outline-none'/>
                                <span className="">USDT</span>
                              </div>
                        </div>
                    </div>
                    <div className="bar flex items-center gap-2 mt-4">
                        <div className="bg-gray-200 rounded-full w-full">
                            <div className="border-4 border-purple-500 rounded-xl w-[90%]"></div>
                        </div>
                        <span className="text-gray-600 font-semibold">90%</span>
                    </div>
                    <div className="balance flex justify-between my-4">
                        <div className="flex gap-5">
                            <Image src="/wallet.png" alt="wallete" height={20} width={20}/>
                            <span className="text-sm font-bold">30.16 USD</span>
                        </div>
                        <button className="bg-purple-300 text-xs text-purple-600 py-0.5 px-4 rounded-2xl">Add funds</button>
                    </div>
                </div>
                )}
                {/* Limit Order */}
                {orderType === 'Limit' && (
                   <div className="MarketOrder mt-3">
                    <h3 className="text-sm text-gray-600 font-semibold">Limit price</h3>
                    <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                        <input type="text" className='w-full py-1 outline-none'/>
                        <span className="">USDT</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                        <div className="Quantity">
                            <h3 className="text-sm text-gray-600 font-semibold">Quantity</h3>
                            <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                              <input type="text" className='w-full py-1 outline-none'/>
                              <span className="">{symbol}</span>
                            </div>
                        </div>
                        <div className="Total">
                             <h3 className="text-sm text-gray-600 font-semibold">Total</h3>
                             <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                                <input type="text" className='w-full py-1 outline-none'/>
                                <span className="">USDT</span>
                              </div>
                        </div>
                    </div>
                    <div className="bar flex items-center gap-2 mt-4">
                        <div className="bg-gray-200 rounded-full w-full">
                            <div className="border-4 border-purple-500 rounded-xl w-[90%]"></div>
                        </div>
                        <span className="text-gray-600 font-semibold">90%</span>
                    </div>
                    <div className="balance flex justify-between my-4">
                        <div className="flex gap-5">
                            <Image src="/wallet.png" alt="wallete" height={20} width={20}/>
                            <span className="text-sm font-bold">30.16 USD</span>
                        </div>
                        <button className="bg-purple-300 text-xs text-purple-600 py-0.5 px-4 rounded-2xl">Add funds</button>
                    </div>
                </div>
                )}
                {/* Stop Market Order */}
                {orderType === 'Stop Market' && (
                   <div className="MarketOrder mt-3">
                    <h3 className="text-sm text-gray-600 font-semibold">Limit price</h3>
                    <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                        <input type="text" className='w-full py-1 outline-none'/>
                        <span className="">USDT</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                        <div className="Quantity">
                            <h3 className="text-sm text-gray-600 font-semibold">Quantity</h3>
                            <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                              <input type="text" className='w-full py-1 outline-none'/>
                              <span className="">{symbol}</span>
                            </div>
                        </div>
                        <div className="Total">
                             <h3 className="text-sm text-gray-600 font-semibold">Total</h3>
                             <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                                <input type="text" className='w-full py-1 outline-none'/>
                                <span className="">USDT</span>
                              </div>
                        </div>
                    </div>
                    <div className="bar flex items-center gap-2 mt-4">
                        <div className="bg-gray-200 rounded-full w-full">
                            <div className="border-4 border-purple-500 rounded-xl w-[90%]"></div>
                        </div>
                        <span className="text-gray-600 font-semibold">90%</span>
                    </div>
                    <div className="balance flex justify-between my-4">
                        <div className="flex gap-5">
                            <Image src="/wallet.png" alt="wallete" height={20} width={20}/>
                            <span className="text-sm font-bold">30.16 USD</span>
                        </div>
                        <button className="bg-purple-300 text-xs text-purple-600 py-0.5 px-4 rounded-2xl">Add funds</button>
                    </div>
                </div>
                )}
            </div>
            ) : (
              // SELL Data
               <div className="SellData my-3 border-b-3 border-gray-300">
                <div className="btns flex border-b-3 border-gray-300 gap-5">
                    <button onClick={() => setOrderType('Limit')}  className={`${orderType === 'Limit' ? 'border-b-4 border-purple-500 text-xs text-gray-500 font-semibold' :'text-xs text-gray-500 font-semibold'} py-0.5 cursor-pointer`}>Limit</button>
                    <button onClick={() => setOrderType('Market')} className={`${orderType === 'Market' ? 'border-b-4 border-purple-500 text-xs text-gray-500 font-semibold' :'text-xs text-gray-500 font-semibold'} py-0.5 cursor-pointer`}>Market</button>
                    <button onClick={() => setOrderType('Stop Market')}  className={`${orderType === 'Stop Market' ? 'border-b-4 border-purple-500 text-xs text-gray-500 font-semibold' :'text-xs text-gray-500 font-semibold'} py-0.5 cursor-pointer`}>Stop Market</button>
                </div>
                {/* Market Order */}
                {orderType === 'Market' && (
                <div className="MarketOrder mt-3">
                    <h3 className="text-sm text-gray-600 font-semibold">Market price</h3>
                    <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                        <input type="text" value={price ?? ''} readOnly className='w-full py-1 outline-none'/>
                        <span className="">USDT</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                        <div className="Quantity">
                            <h3 className="text-sm text-gray-600 font-semibold">Quantity</h3>
                            <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                              <input type="text" value={quantity} onChange={(e) => setQuantity(e.target.value)} className='w-full py-1 outline-none'/>
                              <span className="">{symbol}</span>
                            </div>
                        </div>
                        <div className="Total">
                             <h3 className="text-sm text-gray-600 font-semibold">Total</h3>
                             <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                                <input type="text" value={total} readOnly className='w-full py-1 outline-none'/>
                                <span className="">USDT</span>
                              </div>
                        </div>
                    </div>
                    <div className="bar flex items-center gap-2 mt-4">
                        <div className="bg-gray-200 rounded-full w-full">
                            <div className="border-4 border-purple-500 rounded-xl w-[90%]"></div>
                        </div>
                        <span className="text-gray-600 font-semibold">90%</span>
                    </div>
                    <div className="balance flex justify-between my-4">
                        <div className="flex gap-5">
                            <Image src="/wallet.png" alt="wallete" height={20} width={20}/>
                            <span className="text-sm font-bold">30.16 USD</span>
                        </div>
                        <button className="bg-purple-300 text-xs text-purple-600 py-0.5 px-4 rounded-2xl">Add funds</button>
                    </div>
                </div>
                )}
                {/* Limit Order */}
                {orderType === 'Limit' && (
                   <div className="MarketOrder mt-3">
                    <h3 className="text-sm text-gray-600 font-semibold">Limit price</h3>
                    <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                        <input type="text" className='w-full py-1 outline-none'/>
                        <span className="">USDT</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                        <div className="Quantity">
                            <h3 className="text-sm text-gray-600 font-semibold">Quantity</h3>
                            <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                              <input type="text" className='w-full py-1 outline-none'/>
                              <span className="">{symbol}</span>
                            </div>
                        </div>
                        <div className="Total">
                             <h3 className="text-sm text-gray-600 font-semibold">Total</h3>
                             <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                                <input type="text" className='w-full py-1 outline-none'/>
                                <span className="">USDT</span>
                              </div>
                        </div>
                    </div>
                    <div className="bar flex items-center gap-2 mt-4">
                        <div className="bg-gray-200 rounded-full w-full">
                            <div className="border-4 border-purple-500 rounded-xl w-[90%]"></div>
                        </div>
                        <span className="text-gray-600 font-semibold">90%</span>
                    </div>
                    <div className="balance flex justify-between my-4">
                        <div className="flex gap-5">
                            <Image src="/wallet.png" alt="wallete" height={20} width={20}/>
                            <span className="text-sm font-bold">30.16 USD</span>
                        </div>
                        <button className="bg-purple-300 text-xs text-purple-600 py-0.5 px-4 rounded-2xl">Add funds</button>
                    </div>
                </div>
                )}
                {/* Stop Market Order */}
                {orderType === 'Stop Market' && (
                   <div className="MarketOrder mt-3">
                    <h3 className="text-sm text-gray-600 font-semibold">Limit price</h3>
                    <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                        <input type="text" className='w-full py-1 outline-none'/>
                        <span className="">USDT</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                        <div className="Quantity">
                            <h3 className="text-sm text-gray-600 font-semibold">Quantity</h3>
                            <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                              <input type="text" className='w-full py-1 outline-none'/>
                              <span className="">{symbol}</span>
                            </div>
                        </div>
                        <div className="Total">
                             <h3 className="text-sm text-gray-600 font-semibold">Total</h3>
                             <div className="ip w-full flex justify-center items-center text-sm text-gray-800 font-semibold border border-gray-400 px-3 mt-2 rounded-sm">
                                <input type="text" className='w-full py-1 outline-none'/>
                                <span className="">USDT</span>
                              </div>
                        </div>
                    </div>
                    <div className="bar flex items-center gap-2 mt-4">
                        <div className="bg-gray-200 rounded-full w-full">
                            <div className="border-4 border-purple-500 rounded-xl w-[90%]"></div>
                        </div>
                        <span className="text-gray-600 font-semibold">90%</span>
                    </div>
                    <div className="balance flex justify-between my-4">
                        <div className="flex gap-5">
                            <Image src="/wallet.png" alt="wallete" height={20} width={20}/>
                            <span className="text-sm font-bold">30.16 USD</span>
                        </div>
                        <button className="bg-purple-300 text-xs text-purple-600 py-0.5 px-4 rounded-2xl">Add funds</button>
                    </div>
                </div>
                )}
            </div>
            )}
            {/* Buy Button */}
            <div className="buy w-full border-2 border-black p-1 mt-4 rounded-full">
                <button onClick={handleOrder} disabled={loading} className="w-full bg-black text-white text-sm font-semibold py-2 px-6 rounded-full cursor-pointer">{loading?"Placing...":"Buy BTC/USDT"}</button>
            </div>
            {message && (
                <div className="mt-4 p-3 text-sm text-center rounded-md bg-red-200">
                 {message}
                </div>
            )}
        </div>


        {/* Account Section */}
        <div className="bottom flex-col py-4 px-7 mt-3 border-2 border-gray-200 rounded-3xl">
            <h3 className="text-sm py-1 text-gray-800 font-semibold border-b-2 border-gray-200">Account</h3>
            <div className="flex justify-between py-2 text-xs font-semibold">
                <span>Margin Ratio</span>
                <span>0.00%</span>
            </div>
            <div className="flex justify-between py-2 text-xs font-semibold">
                <span>Maintanance Margin</span>
                <span>0.000000 USDT</span>
            </div>
            <div className="flex justify-between py-2 text-xs font-semibold">
                <span>Margin Balance</span>
                <span>0.000000 USDT</span>
            </div>
        </div>
    </div>
  )
}

export default OrderPanel
