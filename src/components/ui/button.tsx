
import React from 'react'
import clsx from '../clsx'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'secondary'; size?: 'sm' | 'md' }
export function Button({ className, variant='default', size='md', ...rest }: Props) {
  return <button className={clsx('btn', variant==='default'?'btn-default':'btn-secondary', size==='sm'?'px-2 py-1 text-xs':'', className)} {...rest} />
}
export default Button
