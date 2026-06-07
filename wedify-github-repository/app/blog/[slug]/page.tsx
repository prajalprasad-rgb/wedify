import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/data";
import { siteConfig } from "@/lib/constants";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${siteConfig.url}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) notFound();

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-24 text-white sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl">
        <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF37]">{post.category}</p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">{post.title}</h1>
        <p className="mt-5 text-lg leading-8 text-[#BDBDBD]">{post.excerpt}</p>
        <img src={post.image} alt={post.title} className="mt-10 aspect-[16/9] rounded-lg object-cover" />
        <div className="mt-10 space-y-6 text-base leading-8 text-white/76">
          <p>
            A digital invitation becomes premium when it respects both emotion and utility. Guests should understand the story, schedule, venue, dress code, RSVP flow, and updates without searching through separate messages.
          </p>
          <p>
            Wedify pages are built around reusable modules, editable media, rich SEO fields, and future-ready event categories. That gives each couple a refined experience today while keeping the platform ready for new celebration types.
          </p>
          <p>
            Before publishing, admins can refine the article draft, add tags, choose a featured image, write meta copy, and publish only when the page is ready.
          </p>
        </div>
      </article>
    </main>
  );
}
