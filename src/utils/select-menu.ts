import { ILabelValue } from './types'

type LabelConverter<S> = (value: S) => any

interface ISelectValuesOptions<S> {
  labelConverter?: LabelConverter<S>
  equalToModel?: boolean
}

function getLabel<S>(model: S, value: string, options?: ISelectValuesOptions<S>) {
  if (options?.labelConverter) {
    return options.labelConverter(model)
  } else if (options?.equalToModel) {
    return model
  } else {
    return value
  }
}

export function getSelectValues<T extends object, S>(
  data: T,
  options?: ISelectValuesOptions<S>,
  modelFromProperty?: keyof S
) {
  const items: ILabelValue[] = []

  for (const key in data) {
    const model = data[key] as S

    const value = modelFromProperty ? (model[modelFromProperty] as any) : model
    const label = getLabel(model, key, options)

    if (value) {
      items.push({
        value,
        label
      })
    }
  }

  return items
}
