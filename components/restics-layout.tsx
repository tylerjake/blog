"use client";
import React from "react";
import Link from "next/link";

export const Header = () => {
    return (
        <header className="ul-header">
            <div className="header-top-bg-wrapper">
                <div className="ul-header-top">
                    <div className="ul-header-container">
                        <div className="ul-header-top-left">
                            <div className="ul-header-contact-infos">
                                <span className="ul-header-contact-info">
                                    <i className="flaticon-location-pin colored"></i> Rd. Santa Ana, Illinois 85486, United States
                                </span>
                            </div>
                        </div>

                        <div className="ul-header-top-right">
                            <div className="ul-header-auth-options">
                                <i className="flaticon-user"></i>
                                <a href="#">Login</a>
                                <span>/</span>
                                <a href="#">Register</a>
                            </div>

                            <div className="ul-header-socials">
                                <span className="socials-title">Follow us: </span>
                                <div className="links">
                                    <a href="#"><i className="flaticon-facebook"></i></a>
                                    <a href="#"><i className="flaticon-twitter"></i></a>
                                    <a href="#"><i className="flaticon-linkedin-big-logo"></i></a>
                                    <a href="#"><i className="flaticon-youtube"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="header-bottom-bg-wrapper to-be-sticky">
                <div className="ul-header-bottom">
                    <div className="ul-header-bottom-wrapper ul-header-container">
                        <div className="logo-container">
                            <Link href="/" className="d-inline-block">
                                <img src="/assets/img/logo-dark.svg" alt="logo" className="logo" />
                            </Link>
                        </div>

                        <div className="ul-header-nav-wrapper">
                            <div className="to-go-to-sidebar-in-mobile">
                                <nav className="ul-header-nav">
                                    <Link href="/">Home</Link>
                                    <Link href="/about">About</Link>
                                    <Link href="/posts">Blog</Link>
                                    <Link href="/contact">Contact</Link>
                                    <Link href="/admin" className="text-primary font-bold">Admin</Link>
                                </nav>
                            </div>
                        </div>

                        <div className="ul-header-actions">
                            <button className="ul-header-search-opener"><i className="flaticon-search"></i></button>
                            <button><i className="flaticon-grocery-store"></i></button>
                            <Link href="/" className="ul-btn d-sm-inline-flex d-none">
                                order now <i className="flaticon-right"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export const Footer = () => {
    return (
        <footer className="ul-footer">
            <div className="ul-footer-top">
                <div className="ul-container">
                    <div className="ul-footer-top-wrapper">
                        <div className="ul-footer-about">
                            <Link href="/"><img src="/assets/img/logo.svg" alt="logo" /></Link>
                            <p className="ul-footer-about-txt">Phasellus ultricies aliquam volutpat ullamcorper laoreet neque, a lacinia curabitur lacinia mollis</p>
                            <div className="ul-footer-socials">
                                <a href="#"><i className="flaticon-facebook"></i></a>
                                <a href="#"><i className="flaticon-twitter"></i></a>
                                <a href="#"><i className="flaticon-linkedin-big-logo"></i></a>
                                <a href="#"><i className="flaticon-youtube"></i></a>
                            </div>
                        </div>

                        <div className="ul-footer-widget">
                            <h3 className="ul-footer-widget-title">Quick Links</h3>
                            <div className="ul-footer-widget-links">
                                <Link href="/about">About Us</Link>
                                <Link href="/">Our Services</Link>
                                <Link href="/posts">Our Blogs</Link>
                                <Link href="/">FAQ’S</Link>
                                <Link href="/">Contact Us</Link>
                            </div>
                        </div>

                        <div className="ul-footer-widget">
                            <h3 className="ul-footer-widget-title">Our Menu</h3>
                            <div className="ul-footer-widget-links">
                                <Link href="/">Burger King</Link>
                                <Link href="/">Pizza king</Link>
                                <Link href="/">Fresh Food</Link>
                                <Link href="/">Vegetable</Link>
                                <Link href="/">Desserts</Link>
                            </div>
                        </div>

                        <div className="ul-footer-widget ul-nwsltr-widget">
                            <h3 className="ul-footer-widget-title">Newsletter</h3>
                            <form action="#" className="ul-nwsltr-form">
                                <div className="top">
                                    <input type="email" name="email" id="nwsltr-email" placeholder="Your Email Address" className="ul-nwsltr-input" />
                                    <button type="submit"><i className="flaticon-arrow"></i></button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                <div className="ul-footer-vectors">
                    <img src="/assets/img/footer-vector-1.svg" alt="Footer Image" className="ul-footer-vector-1" />
                    <img src="/assets/img/footer-vector-2.svg" alt="Footer Image" className="ul-footer-vector-2" />
                    <img src="/assets/img/footer-vector-3.svg" alt="Footer Image" className="ul-footer-vector-3" />
                </div>
            </div>
            <div className="ul-footer-bottom">
                <div className="ul-container">
                    <div className="ul-footer-bottom-wrapper">
                        <p className="copyright-txt">&copy; {new Date().getFullYear()} Restics. All rights reserved</p>
                        <div className="ul-footer-bottom-nav">
                            <a href="#">Terms & Conditions</a>
                            <a href="#">Privacy Policy</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
