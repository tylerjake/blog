"use client";
import { tinaField, useTina } from "tinacms/dist/react";
import type { PostQuery } from "../../../tina/__generated__/types";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import React from "react";
import Link from "next/link";

interface ClientPageProps {
  query: string;
  variables: {
    relativePath: string;
  };
  data: PostQuery;
}

export default function Post(props: ClientPageProps) {
  const { data } = useTina({
    query: props.query,
    variables: props.variables,
    data: props.data,
  });

  const post = data.post;
  const date = post.date ? new Date(post.date) : new Date();
  const day = date.getDate();
  const month = date.toLocaleString('default', { month: 'short' });

  return (
    <main>
      <div className="ul-breadcrumb">
        <div>
          <h2 className="ul-breadcrumb-title">{post.title}</h2>
          <div className="ul-breadcrumb-nav">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <Link href="/posts">Blogs</Link>
            <span className="separator">/</span>
            <span className="current-page">{post.title}</span>
          </div>
        </div>
      </div>

      <div className="ul-section-spacing">
        <div className="ul-container">
          <div className="row ul-bs-row gy-5">
            <div className="col-lg-8 col-md-7">
              <div className="ul-blog-details">
                <div className="ul-blog-img mb-5">
                  <img src={post.image || "/assets/img/blog-1.png"} alt={post.title} className="w-full rounded-3xl" />
                  <div className="date">
                    <span className="number">{day}</span>
                    <span className="txt">{month}</span>
                  </div>
                </div>

                <div className="ul-blog-txt">
                  <div className="ul-blog-infos mb-4">
                    <div className="ul-blog-info">
                      <span className="icon"><i className="flaticon-user-1"></i></span>
                      <span className="text">By {post.author || "Admin"}</span>
                    </div>
                  </div>

                  <h1 className="ul-section-title mb-4" data-tina-field={tinaField(post, "title")}>
                    {post.title}
                  </h1>

                  <div className="ul-blog-content prose max-w-none" data-tina-field={tinaField(post, "body")}>
                    <TinaMarkdown content={post.body} />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-5">
              <div className="ul-blog-sidebar">
                <div className="ul-blog-sidebar-widget">
                  <h3 className="ul-blog-sidebar-widget-title">Search</h3>
                  <div className="ul-blog-sidebar-widget-content">
                    <form className="ul-blog-search-form">
                      <input type="search" placeholder="Search Here" />
                      <button type="button"><i className="flaticon-search"></i></button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
