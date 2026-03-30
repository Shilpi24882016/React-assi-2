import React from 'react'

function Content() {
    return (
        <div className="row header">

            <div className="header-banner">
                <div className="logo-button">
                    <a
                        href="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/demo-logo.png"
                        download=""
                        style={{ color: "lightgray", textDecoration: "none" }}
                    >
                        <img
                            style={{ verticalAlign: "top" }}
                            src="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/demo-logo.png"
                            alt="logo image"
                            height="60px"
                        />
                    </a>
                </div>
                <nav className="header-menu">
                    <ul className="tab-container">
                        <li>
                            <a
                                style={{
                                    textDecoration: "none",
                                    color: "gray",
                                    fontWeight: 700,
                                    paddingLeft: 0,
                                    marginLeft: "-24px"
                                }}
                                href="index.html"
                            >
                                Home
                            </a>
                        </li>
                        <li>
                            <a
                                style={{ textDecoration: "none", color: "gray" }}
                                href="page-about/index.html"
                            >
                                About
                            </a>
                        </li>
                        <li>
                            <a
                                style={{ textDecoration: "none", color: "gray" }}
                                href="page-downloads/index.html"
                            >
                                Downloads
                            </a>
                        </li>
                        <li className="search-wrapper">
                            <form action="https://www.google.com/search" className="search">
                                <input
                                    className="search"
                                    type="search"
                                    name="q"
                                    placeholder="Search Google"
                                    required=""
                                />
                                <button type="submit">
                                    <i className="search-icon-gray" />
                                </button>
                            </form>
                        </li>
                    </ul>
                </nav>
                <div>
                    <img
                        style={{ marginTop: "-5px" }}
                        src="https://boxbot6.github.io/simple-website-template-with-banner-v3/images/banner-image.png"
                        width="100%"
                    />
                </div>

            </div>
        </div>
    )
}

export default Content
