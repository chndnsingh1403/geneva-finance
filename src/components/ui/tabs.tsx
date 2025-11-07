
import React, { createContext, useContext } from 'react'
type Ctx = { value: string, onChange: (v:string)=>void }
const TabsCtx = createContext<Ctx | null>(null)
export function Tabs({ value, onValueChange, children }:{value:string; onValueChange:(v:string)=>void; children:React.ReactNode}){ return <TabsCtx.Provider value={{ value, onChange:onValueChange }}>{children}</TabsCtx.Provider> }
export function TabsList({ children, className='' }:{children:React.ReactNode; className?:string}){ return <div className={`tabs-list ${className}`}>{children}</div> }
export function TabsTrigger({ value, children }:{value:string; children:React.ReactNode}){ const ctx = useContext(TabsCtx)!; const active = ctx.value===value; return <button className="tabs-trigger" data-active={active} onClick={()=>ctx.onChange(value)}>{children}</button> }
export function TabsContent({ value, children, className='' }:{value:string; children:React.ReactNode; className?:string}){ const ctx = useContext(TabsCtx)!; if (ctx.value !== value) return null; return <div className={className}>{children}</div> }
