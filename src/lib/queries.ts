import { groq } from "next-sanity";

// --- Blog Queries ---

export const allPostsQuery = groq`
  *[_type == "post"] | order(publishedAt desc) {
    title,
    slug,
    author->{name, image},
    mainImage,
    categories[]->{title},
    publishedAt
  }
`;

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    ...,
    author->{name, image, bio},
    categories[]->{title}
  }
`;

// --- Case Study Queries ---

export const allCaseStudiesQuery = groq`
  *[_type == "caseStudy"] | order(_createdAt desc) {
    title,
    slug,
    client,
    mainImage,
    isFeatured,
    results,
    categories[]->{title}
  }
`;

export const caseStudyBySlugQuery = groq`
  *[_type == "caseStudy" && slug.current == $slug][0] {
    ...
  }
`;
