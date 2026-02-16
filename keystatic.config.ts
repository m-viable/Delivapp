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
    docs: collection({
      label: 'Docs / Knowledge Base',
      slugField: 'slug',
      path: 'content/docs/*/',
      format: { data: 'yaml' },
      schema: {
        slug: fields.slug({ name: { label: 'URL Slug' } }),

        // --- Classification ---
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Getting Started', value: 'getting-started' },
            { label: 'Orders & Delivery', value: 'orders-delivery' },
            { label: 'Online Ordering', value: 'online-ordering' },
            { label: 'Marketing & Loyalty', value: 'marketing-loyalty' },
            { label: 'Payments & Pricing', value: 'payments-pricing' },
            { label: 'Integrations', value: 'integrations' },
            { label: 'Customers & Support', value: 'customers-support' },
            { label: 'For Merchants', value: 'merchants' },
            { label: 'Product Updates', value: 'product-updates' },
          ],
          defaultValue: 'getting-started',
        }),
        subcategory: fields.text({
          label: 'Subcategory',
          description: 'Free-form grouping within a category (shown in sidebar)',
        }),
        sortOrder: fields.integer({
          label: 'Sort Order',
          defaultValue: 0,
          description: 'Controls display order within category (lower = first)',
        }),
        draft: fields.checkbox({
          label: 'Draft',
          defaultValue: false,
          description: 'Draft articles are hidden from the live site',
        }),

        // --- Metadata ---
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (props) => props.value,
          description: 'Include audience tags (admin, merchant, operator, dispatcher) for filtering',
        }),
        lastUpdated: fields.date({ label: 'Last Updated' }),
        relatedSlugs: fields.array(fields.text({ label: 'Slug' }), {
          label: 'Related Articles',
          itemLabel: (props) => props.value,
          description: 'Slugs of related docs for cross-linking',
        }),

        // --- Locale-specific titles (3 languages, no global_en) ---
        title_he: fields.text({ label: 'Title (Hebrew)' }),
        title_en: fields.text({ label: 'Title (English)' }),
        title_ru: fields.text({ label: 'Title (Russian)' }),

        // --- Locale-specific descriptions ---
        description_he: fields.text({ label: 'Description (Hebrew)', multiline: true }),
        description_en: fields.text({ label: 'Description (English)', multiline: true }),
        description_ru: fields.text({ label: 'Description (Russian)', multiline: true }),

        // --- 3 content document fields ---
        content_he: fields.markdoc({
          label: 'Content (Hebrew)',
          extension: 'mdoc',
        }),
        content_en: fields.markdoc({
          label: 'Content (English)',
          extension: 'mdoc',
        }),
        content_ru: fields.markdoc({
          label: 'Content (Russian)',
          extension: 'mdoc',
        }),
      },
    }),
  },
});
