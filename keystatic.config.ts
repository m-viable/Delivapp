import { config, fields, collection } from '@keystatic/core';

const CLOUDINARY_URL_DESCRIPTION =
  'Cloudinary URL (must start with https://res.cloudinary.com/)';

const cloudinaryUrl = (label: string) =>
  fields.text({
    label,
    description: CLOUDINARY_URL_DESCRIPTION,
    validation: {
      length: { min: 0 },
    },
  });

export default config({
  storage: {
    kind: 'local',
  },

  collections: {
    posts: collection({
      label: 'Blog Posts',
      slugField: 'slug',
      path: 'content/blog/*/',
      format: { data: 'yaml' },
      schema: {
        slug: fields.slug({ name: { label: 'URL Slug' } }),

        // --- Shared metadata ---
        author: fields.text({ label: 'Author Name' }),
        authorAvatar: cloudinaryUrl('Author Avatar URL'),
        date: fields.date({ label: 'Publish Date', validation: { isRequired: true } }),
        heroImage: cloudinaryUrl('Hero Image URL'),
        readingTimeMinutes: fields.integer({
          label: 'Reading Time (minutes)',
          defaultValue: 5,
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (props) => props.value,
        }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Case Study', value: 'case-study' },
            { label: 'Integration', value: 'integration' },
            { label: 'Product Updates', value: 'product-updates' },
            { label: 'Insights', value: 'insights' },
          ],
          defaultValue: 'case-study',
        }),
        draft: fields.checkbox({
          label: 'Draft',
          defaultValue: false,
          description: 'Draft posts are hidden from the live site',
        }),

        // --- Locale-specific titles ---
        title_he: fields.text({ label: 'Title (Hebrew)' }),
        title_en: fields.text({ label: 'Title (IL English)' }),
        title_ru: fields.text({ label: 'Title (Russian)' }),
        title_global_en: fields.text({ label: 'Title (Global English)' }),

        // --- Locale-specific descriptions ---
        description_he: fields.text({ label: 'Description (Hebrew)', multiline: true }),
        description_en: fields.text({ label: 'Description (IL English)', multiline: true }),
        description_ru: fields.text({ label: 'Description (Russian)', multiline: true }),
        description_global_en: fields.text({
          label: 'Description (Global English)',
          multiline: true,
        }),

        // --- Locale-specific excerpts ---
        excerpt_he: fields.text({ label: 'Excerpt (Hebrew)', multiline: true }),
        excerpt_en: fields.text({ label: 'Excerpt (IL English)', multiline: true }),
        excerpt_ru: fields.text({ label: 'Excerpt (Russian)', multiline: true }),
        excerpt_global_en: fields.text({ label: 'Excerpt (Global English)', multiline: true }),

        // --- 4 content document fields ---
        // Primary content field (Hebrew) stored as the main .mdoc body
        content_he: fields.markdoc({
          label: 'Content (Hebrew)',
          extension: 'mdoc',
        }),
        // Additional content fields stored as separate .mdoc files
        content_en: fields.markdoc({
          label: 'Content (IL English)',
          extension: 'mdoc',
        }),
        content_ru: fields.markdoc({
          label: 'Content (Russian)',
          extension: 'mdoc',
        }),
        content_global_en: fields.markdoc({
          label: 'Content (Global English)',
          extension: 'mdoc',
        }),
      },
    }),
  },
});
