
import React from 'react'
type Option = { value:string; label:string }
export function Select({ value, defaultValue, onValueChange, children, className='' }:{ value?:string; defaultValue?:string; onValueChange?:(v:string)=>void; children:React.ReactNode; className?:string }){
  const opts: Option[] = []
  React.Children.forEach(children, (child:any) => { if (child?.type?.displayName === 'SelectItem') { opts.push({ value: child.props.value, label: child.props.children }) } })
  const [val, setVal] = React.useState<string>(value ?? defaultValue ?? (opts[0]?.value||''))
  React.useEffect(()=>{ if (value!==undefined) setVal(value) }, [value])
  return <select className={"select "+className} value={val} onChange={e=>{ setVal(e.target.value); onValueChange?.(e.target.value) }}>{opts.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
}
export function SelectItem({ value, children }:{ value:string; children:any }){ return null }
SelectItem.displayName = 'SelectItem'
export function SelectTrigger({ children }:{children:any}){ return <>{children}</> }
export function SelectContent({ children }:{children:any}){ return <>{children}</> }
export function SelectValue(){ return null }
