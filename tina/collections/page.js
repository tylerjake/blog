/**
 * @type {import('tinacms').Collection}
 */
export default {
  label: "Page Content",
  name: "page",
  path: "content/page",
  format: "mdx",
  fields: [
    {
      name: "blocks",
      label: "Blocks",
      type: "object",
      list: true,
      templates: [
        {
          name: "resticsHero",
          label: "Restics Banner",
          fields: [
            { name: "subtitle", label: "Subtitle", type: "string" },
            { name: "title", label: "Title", type: "string" },
            { name: "description", label: "Description", type: "string", ui: { component: "textarea" } },
            { name: "image", label: "Image", type: "image" },
            { name: "buttonText", label: "Button Text", type: "string" },
            { name: "buttonLink", label: "Button Link", type: "string" },
          ],
        },
        {
          name: "resticsAbout",
          label: "Restics About",
          fields: [
            { name: "subtitle", label: "Subtitle", type: "string" },
            { name: "title", label: "Title", type: "string" },
            { name: "description", label: "Description", type: "string", ui: { component: "textarea" } },
            {
              name: "features",
              label: "Features",
              type: "object",
              list: true,
              fields: [
                { name: "title", label: "Title", type: "string" },
                { name: "description", label: "Description", type: "string" },
                { name: "icon", label: "Icon Link (Flaticon)", type: "string" },
              ]
            },
            { name: "authorName", label: "Author Name", type: "string" },
            { name: "authorRole", label: "Author Role", type: "string" },
            { name: "authorImage", label: "Author Image", type: "image" },
          ],
        },
        {
          name: "resticsFoods",
          label: "Restics Popular Foods",
          fields: [
            { name: "subtitle", label: "Subtitle", type: "string" },
            { name: "title", label: "Title", type: "string" },
            {
              name: "items",
              label: "Food Items",
              type: "object",
              list: true,
              fields: [
                { name: "title", label: "Title", type: "string" },
                { name: "description", label: "Description", type: "string" },
                { name: "price", label: "Price", type: "string" },
                { name: "image", label: "Image", type: "image" },
              ]
            },
          ],
        },
        {
          name: "resticsDiscount",
          label: "Restics Discount",
          fields: [
            { name: "subtitle", label: "Subtitle", type: "string" },
            { name: "title", label: "Title", type: "string" },
            { name: "description", label: "Description", type: "string" },
            { name: "mainImage", label: "Main Image", type: "image" },
            { name: "productImage", label: "Product Image", type: "image" },
          ],
        },
        {
          name: "content",
          label: "Rich Text Content",
          fields: [
            {
              name: "body",
              label: "Body",
              type: "rich-text",
            },
          ],
        },
      ],
    },
  ],
  ui: {
    router: ({ document }) => {
      if (document._sys.filename === "home") {
        return `/`;
      }
      return undefined;
    },
  },
};
