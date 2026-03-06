import React from "react";
import client from "../../../tina/__generated__/client";
import PostClientPage from "./client-page";

export async function generateStaticParams() {
    const posts = await client.queries.postConnection();
    const paths = posts.data?.postConnection?.edges?.map((edge) => ({
        filename: edge?.node?._sys.filename,
    })) ?? [];
    return paths;
}

export async function generateMetadata({ params }: { params: { filename: string } }) {
    const data = await client.queries.post({
        relativePath: `${params.filename}.md`,
    });
    return {
        title: `${data.data.post.title} — VOID`,
        description: data.data.post.excerpt ?? undefined,
    };
}

export default async function PostPage({ params }: { params: { filename: string } }) {
    const data = await client.queries.post({
        relativePath: `${params.filename}.md`,
    });

    return <PostClientPage {...data} />;
}
