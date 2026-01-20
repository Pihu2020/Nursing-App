export type NullablePartial<T> = {
  [K in keyof T]?: T[K] | null | undefined
}

export type RequiredNonNullable<T> = {
  [K in keyof T]-?: NonNullable<T[K]>
}

// Validation patterns
export const phoneRegExp = /^(\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9})?$/

export const fiscalCodeRegExp = /^[A-Z]{6}[A-Z0-9]{2}[A-Z][A-Z0-9]{2}[A-Z][A-Z0-9]{3}[A-Z]$/

export const atecoCodeRegExp = /^\d\d?(?:\.\d\d?)?(?:\.\d\d?)?$/

export const vatNumberRegExp = /^[0-9]{11}$/

const errorMessageForMandatory = function (field: string) {
  return `${field} is mandatory`
}

const errorMessageGreaterThan = function (value: number) {
  return `The value should be greater than ${value}`
}

const errorMessageGreaterOrEqualThan = function (value: number) {
  return `The value should be greater or equal than ${value}`
}

const errorMessageLowerThan = function (value: number) {
  return `The value should be lower than ${value}`
}

const errorMessageLowerOrEqualThan = function (value: number) {
  return `The value should be lower or equal than ${value}`
}

const errorMessageForValueLen = function (field: string, min: number) {
  return `${field} Must be long at least ${min}`
}

export {
  errorMessageForMandatory,
  errorMessageForValueLen,
  errorMessageGreaterThan,
  errorMessageGreaterOrEqualThan,
  errorMessageLowerThan,
  errorMessageLowerOrEqualThan
}
