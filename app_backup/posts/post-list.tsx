"use client";
import React from "react";
import Link from "next/link";
import { PostConnectionQuery } from "../../tina/__generated__/types";

export default function PostList(props: { data: PostConnectionQuery }) {
  return (
    <main>
      {/* BREADCRUMB SECTION START */}
      <div className="ul-breadcrumb">
        <div>
          <h2 className="ul-breadcrumb-title">Blogs</h2>
          <div className="ul-breadcrumb-nav">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span className="current-page">Blogs</span>
          </div>
        </div>
      </div>

      <div className="ul-section-spacing">
        <div className="ul-container">
          <div className="row ul-bs-row gy-5">
            <div className="col-lg-8 col-md-7">
              <div>
                {props.data.postConnection.edges?.map((post) => {
                  const node = post?.node;
                  if (!node) return null;

                  const date = node.date ? new Date(node.date) : new Date();
                  const day = date.getDate();
                  const month = date.toLocaleString('default', { month: 'short' });

                  return (
                    <div key={node.id} className="ul-blog-wrapper">
                      <div className="ul-blog ul-blog-inner">
                        <div className="ul-blog-img">
                          <img src={node.image || "/assets/img/blog-1.png"} alt={node.title} />
                          <div className="date">
                            <span className="number">{day}</span>
                            <span className="txt">{month}</span>
                          </div>
                        </div>

                        <div className="ul-blog-txt">
                          <div className="ul-blog-infos">
                            <div className="ul-blog-info">
                              <span className="icon"><i className="flaticon-user-1"></i></span>
                              <span className="text">By {node.author || "Admin"}</span>
                            </div>
                            <div className="ul-blog-info">
                              <span className="icon"><i className="flaticon-bubble-chat"></i></span>
                              <span className="text">Tina Post</span>
                            </div>
                          </div>
                          <Link href={`/posts/${node._sys.filename}`} className="ul-blog-title">
                            {node.title}
                          </Link>
                          <p className="ul-blog-excerpt">{node.excerpt}</p>
                          <Link href={`/posts/${node._sys.filename}`} className="ul-btn">
                            Read More <span className="icon"><i className="flaticon-right"></i></span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sidebar Mockup */}
            <div className="col-lg-4 col-md-5">
              <div className="ul-blog-sidebar">
                <div className="ul-blog-sidebar-widget">
                  <h3 className="ul-blog-sidebar-widget-title">Categories</h3>
                  <div className="ul-blog-sidebar-widget-content">
                    <div className="ul-blog-sidebar-categories">
                      <a href="#">Breakfast <span>(08)</span></a>
                      <a href="#">Restaurant <span>(11)</span></a>
                      <a href="#">Dinner <span>(18)</span></a>
                    </div>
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
