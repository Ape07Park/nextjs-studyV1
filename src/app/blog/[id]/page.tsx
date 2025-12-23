import { log } from "console";


export default async function BlogPostPage({ params }) {

    const { id } = await params;

    // console.log(params);

    return (
        <main>
            <h1>Blog post</h1>
            <p>{id}</p>
        </main>
    )
}