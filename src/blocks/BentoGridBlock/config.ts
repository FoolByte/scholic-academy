import type { Block, Option } from 'payload'

import { iconField } from '@/fields/iconField'
import { iconOptions } from '@/config/icons' // sesuaikan path dengan lokasi iconOptions kamu

const colSpanOptions: Option[] = [
  { label: '3 — 1/4 lebar', value: '3' },
  { label: '4 — 1/3 lebar', value: '4' },
  { label: '5 — 5/12 lebar', value: '5' },
  { label: '6 — 1/2 lebar', value: '6' },
  { label: '7 — 7/12 lebar', value: '7' },
  { label: '8 — 2/3 lebar', value: '8' },
  { label: '9 — 3/4 lebar', value: '9' },
  { label: '12 — Penuh', value: '12' },
]

const rowSpanOptions: Option[] = [
  { label: '1 baris', value: '1' },
  { label: '2 baris', value: '2' },
  { label: '3 baris', value: '3' },
  { label: '4 baris', value: '4' },
]

export const bentoGridBlock: Block = {
  slug: 'bentoGridBlock',
  interfaceName: 'BentoGridBlock',
  labels: {
    singular: 'Bento Grid',
    plural: 'Bento Grids',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow',
      admin: { placeholder: 'e.g. Penerapan Nyata, Bukan Teori Semata' },
    },
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
      admin: { placeholder: 'e.g. Teknologi Nyata di Tangan Siswa Sejak Hari Pertama' },
    },
    {
      name: 'subtitle',
      type: 'textarea',
      label: 'Subtitle',
      admin: { placeholder: 'Deskripsi singkat di bawah judul...' },
    },
    {
      name: 'denseFlow',
      type: 'checkbox',
      label: 'Isi celah kosong otomatis (dense)',
      defaultValue: false,
      admin: {
        description:
          'Aktifkan jika ada ruang kosong di grid. Catatan: urutan visual bisa berbeda dari urutan di admin.',
      },
    },
    {
      name: 'cards',
      type: 'array',
      label: 'Cards',
      minRows: 1,
      labels: { singular: 'Card', plural: 'Cards' },
      admin: {
        description:
          'Urutan card = urutan penempatan di grid (kiri ke kanan, atas ke bawah). Grid total 12 kolom.',
      },
      fields: [
        {
          name: 'type',
          type: 'radio',
          label: 'Tipe Card',
          defaultValue: 'image',
          options: [
            { label: 'Image Card', value: 'image' },
            { label: 'List Card', value: 'list' },
            { label: 'Item Card', value: 'item' },
          ],
          admin: { layout: 'horizontal' },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'colSpan',
              type: 'select',
              label: 'Lebar (kolom dari 12)',
              defaultValue: '6',
              options: colSpanOptions,
              admin: { width: '50%' },
            },
            {
              name: 'rowSpan',
              type: 'select',
              label: 'Tinggi (jumlah baris)',
              defaultValue: '1',
              options: rowSpanOptions,
              admin: { width: '50%' },
            },
          ],
        },

        // ───── Image card ─────
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Gambar',
          required: true,
          admin: { condition: (_, siblingData) => siblingData?.type === 'image' },
        },
        {
          name: 'imageAspect',
          type: 'select',
          label: 'Rasio Gambar',
          defaultValue: 'landscape',
          options: [
            { label: 'Landscape (4:3)', value: 'landscape' },
            { label: 'Video (16:9)', value: 'video' },
            { label: 'Wide (21:9)', value: 'wide' },
            { label: 'Persegi (1:1)', value: 'square' },
            { label: 'Isi sisa tinggi card', value: 'fill' },
          ],
          admin: {
            description: '"Isi sisa tinggi" cocok untuk card yang rowSpan-nya lebih besar.',
            condition: (_, siblingData) => siblingData?.type === 'image',
          },
        },

        // ───── Item card ─────
        iconField(),

        {
          name: 'title',
          type: 'text',
          label: 'Judul',
          required: true,
          admin: {
            placeholder: 'e.g. Lab Prototyping IoT & Smart Systems',
            condition: (_, siblingData) => ['image', 'item'].includes(siblingData?.type),
          },
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Deskripsi Singkat',
          admin: {
            placeholder: 'Deskripsi singkat card...',
            rows: 3,
            condition: (_, siblingData) => ['image', 'item'].includes(siblingData?.type),
          },
        },

        // ───── List card ─────
        {
          name: 'listTitle',
          type: 'text',
          label: 'Judul List (opsional)',
          admin: { condition: (_, siblingData) => siblingData?.type === 'list' },
        },
        {
          name: 'items',
          type: 'array',
          label: 'Items',
          minRows: 1,
          labels: { singular: 'Item', plural: 'Items' },
          admin: { condition: (_, siblingData) => siblingData?.type === 'list' },
          fields: [
            iconField(),
            {
              name: 'title',
              type: 'text',
              label: 'Judul',
              required: true,
              admin: { placeholder: 'e.g. Python & Computational Thinking' },
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Deskripsi',
            },
          ],
        },
      ],
    },
  ],
}
