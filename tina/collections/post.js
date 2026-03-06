/**
 * @type {import('tinacms').Collection}
 */
export default {
  label: "Posts",
  name: "post",
  path: "content/post",
  format: "md",
  fields: [
    {
      type: "string",
      name: "title",
      label: "Title",
      isTitle: true,
      required: true,
    },
    {
      type: "string",
      name: "excerpt",
      label: "Excerpt",
      ui: {
        component: "textarea",
      },
    },
    {
      type: "string",
      name: "category",
      label: "Category",
      options: ["AI", "Space", "Cyberculture", "Biotech", "Quantum", "Design", "Philosophy"],
    },
    {
      type: "datetime",
      name: "date",
      label: "Date",
    },
    {
      type: "number",
      name: "readingTime",
      label: "Reading Time (minutes)",
    },
    {
      type: "string",
      name: "author",
      label: "Author",
    },
    {
      type: "string",
      name: "coverGradient",
      label: "Cover Gradient (CSS)",
    },
    {
      type: "rich-text",
      name: "body",
      label: "Body",
      isBody: true,
      templates: [
        {
          name: "Quote",
          label: "Editorial Quote",
          fields: [
            {
              name: "content",
              label: "Quote Text",
              type: "string",
              ui: { component: "textarea" },
            },
            {
              name: "author",
              label: "Author / Source",
              type: "string",
            },
          ],
        },
      ],
    },
  ],
  ui: {
    router: ({ document }) => {
      return `/post/${document._sys.filename}`;
    },
  },
};
