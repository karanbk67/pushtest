import { BellDot } from 'lucide-react'
import React from 'react'
import Link from 'next/link';

const Notification = () => {
  return (<Link href={'/notifications'} className='group relative'>
    <BellDot className="w-5 h-5 hover:text-emerald-700 hoverEffect flex items-center transform transition-transform duration-300 hover:scale-150" />
    <span className="absolute -top-1 -right-1 bg-shop_dark_green w-3.5 h-3.5 rounded-full test-xs text-white font-semibold flex items-center justify-center">0</span>
    </Link>
    
  )
}

export default Notification