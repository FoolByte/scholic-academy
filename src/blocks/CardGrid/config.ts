import { iconOptions } from '@/config/icons'
import type { Block } from 'payload'

export const CardGridBlock: Block = {
  slug: 'cardGrid',
  interfaceName: 'CardGridBlock',
  labels: {
    singular: 'Card Grid',
    plural: 'Card Grids',
  },
  fields: [
    {
      name: 'cards',
      label: 'Daftar Item Kartu',
      type: 'array',
      minRows: 1,
      labels: {
        singular: 'Kartu',
        plural: 'Kartu',
      },
      fields: [
        {
          name: 'icon',
          label: 'Ikon',
          type: 'select',
          options: iconOptions,
          admin: {
            width: '100%',
            description: 'Pilih ikon yang mewakili kartu ini.',
          },
        },
        {
          name: 'title',
          label: 'Judul',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          label: 'Deskripsi Singkat',
          type: 'textarea',
          admin: {
            rows: 3, // Membuat kotak teks tidak terlalu tinggi
          },
        },
      ],
    },
  ],
}
