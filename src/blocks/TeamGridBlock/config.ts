import type { Block } from 'payload'

export const teamGridBlock: Block = {
  slug: 'teamGridBlock',
  interfaceName: 'TeamGridBlock',
  labels: {
    singular: 'Team Grid',
    plural: 'Team Grids',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow',
      admin: {
        placeholder: 'e.g. Our Experts',
      },
    },
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
      admin: {
        placeholder: 'e.g. Meet Our Teaching Team',
      },
    },
    {
      name: 'subtitle',
      type: 'textarea',
      label: 'Subtitle',
      admin: {
        placeholder: 'e.g. Dedicated professionals committed to excellence in education...',
      },
    },
    {
      name: 'team',
      type: 'array',
      label: 'Team Members',
      minRows: 1,
      labels: {
        singular: 'Member',
        plural: 'Members',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Profile Image',
          required: true,
        },
        {
          name: 'badge',
          type: 'text',
          label: 'Badge / Role Category',
          admin: {
            placeholder: 'e.g. Cambridge Mathematics & CT Lead',
          },
        },
        {
          name: 'name',
          type: 'text',
          label: 'Name',
          required: true,
          admin: {
            placeholder: 'e.g. Bambang Wicaksono, M.Pd.',
          },
        },
        {
          name: 'qualifications',
          type: 'text',
          label: 'Qualifications / Degrees',
          admin: {
            placeholder: 'e.g. M.Pd. Pendidikan Fisika Terapan (UI)',
          },
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          admin: {
            placeholder: 'Tuliskan deskripsi singkat mengenai fokus atau keahlian...',
          },
        },
      ],
    },
  ],
}
