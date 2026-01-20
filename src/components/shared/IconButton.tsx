import React from 'react'
import classnames from 'classnames'

interface IIconButtonProps
  extends React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
  children: JSX.Element
}

export const IconButton: React.FC<IIconButtonProps> = ({ children, ...props }) => {
  return (
    <button className={classnames('text-black hover:text-gray-500 disabled:text-gray-400', props.className)} {...props}>
      {children}
    </button>
  )
}
