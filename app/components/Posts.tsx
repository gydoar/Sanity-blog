import type { SanityDocument } from "next-sanity";
import Link from "next/link";

const Posts = ({ posts = []}: {posts: SanityDocument[]}) => {
    const numberOfPosts = posts.length === 1 ? '1 post' : `${posts.length}` + ' posts';
    return(
        <div className="mx-auto grid grid-cols-1 divide-y divide-blue-100">
            <p className="text-gray-500">{numberOfPosts}</p>
            {posts.map((post) => 
                <Link
                className="p-4 text-blue-600 underline underline-offset-2 hover:opacity-90"
                    key={post._id}
                    href={post.slug.current} >
                    <h2 className="font-medium ">{post.title}</h2>
                </Link>
            )}
        </div>
    )
}

export default Posts