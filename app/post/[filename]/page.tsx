import React from "react";
import client from "../../../tina/__generated__/client";
import PostClientPage from "./client-page";

export async function generateStaticParams() {
    const posts = await client.queries.postConnection();
    return (
        posts.data?.postConnection?.edges?.map((edge) => ({
            filename: edge?.node?._sys.filename,
        })) ?? []
    );
}

export async function generateMetadata({
    params,
}: {
    params: { filename: string };
}) {
    const data = await client.queries.post({
        relativePath: `${params.filename}.md`,
    });
    return {
        title: `${data.data.post.title} — VOID`,
        description: data.data.post.excerpt ?? undefined,
        openGraph: {
            title: data.data.post.title,
            description: data.data.post.excerpt ?? "",
            type: "article",
        },
    };
}

export default async function PostPage({
    params,
}: {
    params: { filename: string };
}) {
    const data = await client.queries.post({
        relativePath: `${params.filename}.md`,
    });

    // Fetch all posts for Related section
    const allPosts = await client.queries.postConnection({ last: 50 });
    const currentCategory = data.data.post.category;
    const related = (allPosts.data?.postConnection?.edges ?? [])
        .map((e) => e?.node)
        .filter(
            (n) =>
                n &&
                n._sys.filename !== params.filename &&
                n.category === currentCategory
        )
        .slice(0, 3)
        .map((n) => ({
            filename: n!._sys.filename,
            title: n!.title,
            category: n!.category ?? null,
            readingTime: n!.readingTime ?? null,
        }));

    return <PostClientPage {...data} related={related} />;
}
