import {defineField, defineType} from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'array',
      of: [{type: 'block'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image_1',
      type: 'image',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image_2',
      type: 'image',
    }),
    defineField({
      name: 'image_3',
      type: 'image',
    }),
    defineField({
      name: 'link',
      type: 'string',
    }),
  ],
})
