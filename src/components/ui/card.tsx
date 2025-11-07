
import React from 'react'
export function Card({ className='', children }:{className?:string; children:React.ReactNode}) { return <div className={`card ${className}`}>{children}</div> }
export function CardContent({ className='', children }:{className?:string; children:React.ReactNode}) { return <div className={`card-content ${className}`}>{children}</div> }
export default Card
