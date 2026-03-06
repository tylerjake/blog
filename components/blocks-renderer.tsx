"use client";
import React from "react";
import { PageBlocks } from "../tina/__generated__/types";
import { tinaField } from "tinacms/dist/react";

export const Blocks = ({ blocks }: { blocks: PageBlocks[] }) => {
    return (
        <>
            {blocks
                ? blocks.map(function (block, i) {
                    switch (block.__typename) {
                        case "PageBlocksResticsHero":
                            return <ResticsHero key={i} data={block} />;
                        case "PageBlocksResticsAbout":
                            return <ResticsAbout key={i} data={block} />;
                        case "PageBlocksResticsFoods":
                            return <ResticsFoods key={i} data={block} />;
                        case "PageBlocksResticsDiscount":
                            return <ResticsDiscount key={i} data={block} />;
                        default:
                            return null;
                    }
                })
                : null}
        </>
    );
};

const ResticsHero = ({ data }: { data: PageBlocksResticsHero }) => {
    return (
        <section className="ul-banner">
            <div className="top">
                <div className="row gy-4 row-cols-md-2 row-cols-1 align-items-center flex-column-reverse flex-md-row">
                    <div className="col">
                        <div className="ul-banner-txt">
                            <div className="ul-banner-txt-slide">
                                <div>
                                    <span data-tina-field={tinaField(data, "subtitle")} className="ul-banner-sub-title">{data.subtitle}</span>
                                    <h1 data-tina-field={tinaField(data, "title")} className="ul-banner-title">{data.title}</h1>
                                    <p data-tina-field={tinaField(data, "description")} className="ul-banner-descr">{data.description}</p>
                                    <div className="ul-banner-btns">
                                        <a href={data.buttonLink || "#"} className="ul-btn">{data.buttonText} <i className="flaticon-right"></i></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="ul-banner-img">
                            <img data-tina-field={tinaField(data, "image")} src={data.image || "/assets/img/banner-img-1.png"} alt="Banner Image" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="ul-banner-vectors">
                <img src="/assets/img/banner-vector-1.png" alt="vector" className="vector-1" />
                <img src="/assets/img/banner-vector-2.png" alt="vector" className="vector-2" />
                <img src="/assets/img/banner-vector-3.png" alt="vector" className="vector-3" />
            </div>
        </section>
    );
};

const ResticsAbout = ({ data }: { data: PageBlocksResticsAbout }) => {
    return (
        <section className="ul-about ul-section-spacing">
            <div className="ul-container">
                <div className="row row-cols-xxl-2 row-cols-1 align-items-center gy-4">
                    <div className="col-xl-5 col-lg-4 col-md-5 col">
                        <div className="ul-about-imgs">
                            <div className="vector-img">
                                <img src="/assets/img/about-img-1.jpg" alt="Image" />
                            </div>
                            <img src="/assets/img/about-img-2.jpg" alt="Image" />
                        </div>
                    </div>
                    <div className="col-xl-7 col-lg-8 col-md-7 col">
                        <div className="ul-about-txt">
                            <span data-tina-field={tinaField(data, "subtitle")} className="ul-section-sub-title ul-section-sub-title--2">
                                <i className="flaticon-tray"></i> {data.subtitle} <i className="flaticon-tray"></i>
                            </span>
                            <h2 data-tina-field={tinaField(data, "title")} className="ul-section-title">{data.title}</h2>
                            <p data-tina-field={tinaField(data, "description")} className="ul-section-descr">{data.description}</p>

                            <div className="ul-about-list">
                                {data.features?.map((item, i) => (
                                    <div key={i} className="ul-about-list-item">
                                        <div className="icon"><i className={item.icon || "flaticon-quality"}></i></div>
                                        <div className="txt">
                                            <h3 className="ul-about-list-item-title">{item.title}</h3>
                                            <p className="ul-about-list-item-descr">{item.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="ul-about-author">
                                <div className="left">
                                    <div className="ul-about-author-img">
                                        <img src={data.authorImage || "/assets/img/author.png"} alt="Author" />
                                    </div>
                                    <div className="author-txt">
                                        <span className="ul-about-author-title">{data.authorRole}</span>
                                        <h3 className="ul-about-author-name">{data.authorName}</h3>
                                    </div>
                                </div>
                                <div className="right">
                                    <img src="/assets/img/signature.png" alt="signature" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const ResticsFoods = ({ data }: { data: PageBlocksResticsFoods }) => {
    return (
        <section className="ul-foods ul-section-spacing">
            <div className="ul-container text-center">
                <span data-tina-field={tinaField(data, "subtitle")} className="ul-section-sub-title">
                    <i className="flaticon-tray"></i> {data.subtitle} <i className="flaticon-tray"></i>
                </span>
                <h2 data-tina-field={tinaField(data, "title")} className="ul-section-title">{data.title}</h2>
            </div>
            <div className="ul-foods-container px-4">
                <div className="row g-4">
                    {data.items?.map((item, i) => (
                        <div key={i} className="col-lg-4 col-md-6">
                            <div className="ul-food">
                                <div className="ul-food-img">
                                    <img src={item.image || "/assets/img/food-1.png"} alt={item.title} />
                                </div>
                                <div className="ul-food-txt text-center">
                                    <h3 className="ul-food-title text-xl font-bold">{item.title}</h3>
                                    <p className="ul-food-sub-title text-sm opacity-70 mb-4">{item.description}</p>
                                    <div className="ul-food-bottom flex justify-between items-center mt-4">
                                        <span className="ul-food-price font-bold text-primary">{item.price}</span>
                                        <div className="ul-food-rating text-yellow-500">
                                            <i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star"></i><i className="flaticon-star"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ResticsDiscount = ({ data }: { data: PageBlocksResticsDiscount }) => {
    return (
        <section className="ul-discount ul-section-spacing">
            <div className="ul-container">
                <div className="row g-4 align-items-center">
                    <div className="col-md-5">
                        <div className="ul-discount-txt">
                            <span data-tina-field={tinaField(data, "subtitle")} className="ul-section-sub-title ul-section-sub-title--2">
                                <i className="flaticon-tray"></i> {data.subtitle} <i className="flaticon-tray"></i>
                            </span>
                            <h2 data-tina-field={tinaField(data, "title")} className="ul-section-title">{data.title}</h2>
                            <p data-tina-field={tinaField(data, "description")} className="ul-section-descr">{data.description}</p>
                            <a href="#" className="ul-btn ul-btn--2">Order Now <i className="flaticon-right"></i></a>
                        </div>
                    </div>
                    <div className="col-md-7">
                        <div className="ul-discount-img relative">
                            <img src={data.mainImage || "/assets/img/discount-img.jpg"} alt="Discount" className="main-img rounded-3xl" />
                            <img src={data.productImage || "/assets/img/discount-product-img.png"} alt="Product" className="ul-discount-product-img absolute bottom-0 right-0 w-1/2" />
                            <img src="/assets/img/discount-sticker.png" alt="Sticker" className="discount-sticker absolute top-10 left-10" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
