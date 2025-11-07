
import React from 'react'
import clsx from '../clsx'
export function Badge({ children, variant='solid', className='' }:{children:React.ReactNode; variant?:'solid'|'outline'|'destructive'; className?:string}){
  const base = 'badge'
  const tone = variant==='outline' ? 'border-gray-300 text-gray-700' : variant==='destructive' ? 'bg-rose-50 border-rose-200 text-rose-700' : 'bg-gray-100 border-gray-200 text-gray-800'
  return <span className={clsx(base, tone, className)}>{children}</span>
}
export default Badge
