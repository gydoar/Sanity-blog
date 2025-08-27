import { sanityFetch } from "@/sanity/lib/fetch";
import { postsQuery } from "@/sanity/lib/queries";
import { SanityDocument } from "next-sanity";
import Posts from "./components/Posts";

export default async function Home() {
  const posts: SanityDocument[] = await sanityFetch({ query: postsQuery });

  return (
      <main className="max-w-7xl min-h-screen px-4 py-16">
      <h1 className="py-10 text-5xl text-center font-semibold">Example Blog</h1>
      <Posts posts={posts}/>
      </main>
  );
}
