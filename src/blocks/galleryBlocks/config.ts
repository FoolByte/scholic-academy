import type { Block } from 'payload'

export const GalleryBlock: Block = {
  slug: 'galleryBlock',
  interfaceName: 'GalleryBlock',
  fields: [
    {
      name: 'galleryItems', // Menampung banyak item galeri
      label: 'Daftar Item Galeri',
      type: 'array',
      minRows: 1, // Minimal harus ada 1 foto jika blok ini digunakan
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Foto Galeri',
        },
        {
          name: 'category',
          type: 'text',
          required: true,
          label: 'Kategori',
        },
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Judul',
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
          label: 'Deskripsi Singkat',
        },
      ],
    },
  ],
}
