import { IFieldError } from '../utils'

export const getFilePickerTheme = (error: IFieldError) => {
  return {
    field: {
      input: {
        colors: {
          gray: `bg-white text-gray-900 focus:border-green-500 focus:ring-green-500 '}`
        }
      }
    }
  }
}
