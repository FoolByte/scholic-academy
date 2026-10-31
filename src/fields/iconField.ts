import type { SelectField } from 'payload'

import { iconOptions } from '@/config/icons'

type IconFieldOverrides = Partial<Omit<SelectField, 'type' | 'options' | 'hasMany' | 'validate'>>

export const iconField = (overrides: IconFieldOverrides = {}): SelectField => ({
  name: 'icon',
  label: 'Ikon',
  ...overrides,
  type: 'select',
  hasMany: false,
  options: iconOptions,
  admin: {
    ...overrides.admin,
    components: {
      ...overrides.admin?.components,
      Field: '@/fields/IconPicker/Component#IconPickerField',
    },
  },
})
