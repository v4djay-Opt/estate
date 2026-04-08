import { defineField, defineType } from "sanity";

export default defineType({
  name: "caseStudy",
  title: "Case Study",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "client",
      title: "Client Name",
      type: "string",
    }),
    defineField({
      name: "mainImage",
      title: "Main image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [{ type: "reference", to: { type: "category" } }],
    }),
    defineField({
      name: "isFeatured",
      title: "Featured Case Study",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "problem",
      title: "The Problem",
      type: "text",
      description: "Brief description of the challenges faced by the agency.",
    }),
    defineField({
      name: "solution",
      title: "Our Solution",
      type: "array",
      of: [{ type: "block" }],
      description: "Detailed description of the digital strategy and technical implementation.",
    }),
    defineField({
      name: "results",
      title: "Results & Impact",
      type: "array",
      of: [
        {
          type: "object",
          name: "metric",
          fields: [
            { name: "label", type: "string", title: "Metric Label (e.g. Lead Growth)" },
            { name: "value", type: "string", title: "Value (e.g. +240%)" },
          ],
        },
      ],
    }),
    defineField({
      name: "gallery",
      title: "Project Gallery",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
  ],
  preview: {
    select: {
      title: "title",
      client: "client",
      media: "mainImage",
    },
    prepare(selection) {
      const { client } = selection;
      return { ...selection, subtitle: client && `for ${client}` };
    },
  },
});
