'use client'

import React from 'react'
import { FieldDescription, FieldError, FieldLabel, useField } from '@payloadcms/ui'
import type { SelectFieldClientComponent } from 'payload'

import { IconMap, iconOptions } from '@/config/icons'

export const IconPickerField: SelectFieldClientComponent = ({ field, path, readOnly }) => {
  const fieldPath = path ?? field.name
  const { value, setValue, showError } = useField<string | null>({ path: fieldPath })

  return (
    <div className="field-type" style={{ marginBottom: 'var(--base)' }}>
      <FieldLabel label={field.label} path={fieldPath} required={field.required} />

      <div
        role="radiogroup"
        aria-label={typeof field.label === 'string' ? field.label : 'Ikon'}
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}
      >
        {iconOptions.map((option) => {
          const Icon = IconMap[option.value]
          const selected = value === option.value

          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={option.label}
              title={option.label}
              disabled={readOnly}
              onClick={() => setValue(selected && !field.required ? null : option.value)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 44,
                height: 44,
                borderRadius: 8,
                cursor: readOnly ? 'not-allowed' : 'pointer',
                color: 'var(--theme-text)',
                background: selected ? 'var(--theme-elevation-150)' : 'var(--theme-input-bg)',
                border: selected
                  ? '2px solid var(--theme-text)'
                  : '1px solid var(--theme-elevation-150)',
                opacity: readOnly ? 0.5 : 1,
              }}
            >
              <Icon size={20} aria-hidden />
            </button>
          )
        })}
      </div>

      {!field.required && value && !readOnly && (
        <button
          type="button"
          onClick={() => setValue(null)}
          style={{
            marginTop: 8,
            padding: 0,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            textDecoration: 'underline',
            color: 'var(--theme-elevation-500)',
            fontSize: 13,
          }}
        >
          Hapus ikon
        </button>
      )}

      <FieldError path={fieldPath} showError={showError} />
      {field.admin?.description && (
        <FieldDescription description={field.admin.description} path={fieldPath} />
      )}
    </div>
  )
}
