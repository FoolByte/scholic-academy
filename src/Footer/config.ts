import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media', // Sesuaikan dengan nama collection media Anda
      required: false,
    },
    {
      name: 'schoolInfo',
      type: 'group',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
        { name: 'accreditation', type: 'text' },
      ],
    },
    {
      name: 'navigation',
      type: 'array',
      fields: [link({ appearances: false })],
      maxRows: 6,
    },
    {
      name: 'contactInfo',
      type: 'group',
      fields: [
        { name: 'address', type: 'textarea' },
        { name: 'email', type: 'email' },
        { name: 'phone', type: 'text' },
      ],
    },
    {
      name: 'communication',
      type: 'group',
      fields: [
        { name: 'description', type: 'textarea' },
        { name: 'whatsappLabel', type: 'text', defaultValue: 'Hubungi Via WhatsApp' },
        { name: 'whatsappUrl', type: 'text' },
      ],
    },
    {
      name: 'bottomBar',
      type: 'group',
      fields: [
        { name: 'copyright', type: 'text' },
        {
          name: 'legalLinks',
          type: 'array',
          fields: [link({ appearances: false })],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
