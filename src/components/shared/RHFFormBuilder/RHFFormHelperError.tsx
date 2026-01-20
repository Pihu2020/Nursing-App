import { classNames } from '@/utils/classNames'
import React from 'react'

interface IRHFFormHelperErrorProps {
  name?: string
  error?: { message?: string }
  color?: string
  className?: string
}

export const RHFFormHelperError: React.FC<IRHFFormHelperErrorProps> = ({ name, error, className }) => {
  return error ? (
    <p className={classNames('mt-1 text-sm text-red-600', className)} id={`${name}-error`}>
      {error.message}
    </p>
  ) : null
}
