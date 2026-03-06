import client from "../../tina/__generated__/client";

function generateRss(posts: any[]) {
    const siteUrl = "https://void-journal.vercel.app"; // Assuming this is the deploy URL
    const lastBuildDate = posts.length > 0 ? new Date((posts[0] as any).node.date).toUTCString() : new Date().toUTCString();

    const items = posts.map((edge) => {
        const post = edge.node;
        const link = `${siteUrl}/post/${post._sys.filename}`;
        return `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description><![CDATA[${post.excerpt || ""}]]></description>
      ${post.category ? `<category>${post.category}</category>` : ""}
      ${post.author ? `<author>${post.author}</author>` : ""}
    </item>`;
    });

    return `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>VOID Journal</title>
    <link>${siteUrl}</link>
    <description>Dispatches from the technological edge. We track AI, space, biotech, quantum and cyberculture.</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items.join("")}
  </channel>
</rss>`;
}

export async function GET() {
    try {
        const postsResponse = await client.queries.postConnection({
            sort: "date",
            last: 50,
        });

        // Edges are returned in ascending order by string or descending depending on pagination/cursor, 
        // we reverse it to have newest first.
        const posts = [...(postsResponse.data.postConnection.edges || [])].reverse().filter(p => !!p?.node);

        const rss = generateRss(posts);

        return new Response(rss, {
            headers: {
                "Content-Type": "application/xml",
                "Cache-Control": "s-maxage=1200, stale-while-revalidate",
            },
        });
    } catch (error) {
        console.error("Error generating RSS feed:", error);
        return new Response("Failed to generate RSS feed", { status: 500 });
    }
}
