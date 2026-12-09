import { useParams, Link } from "react-router-dom";
import BlogSidebar from "../components/blogSidebar";
import { useBlogApi } from "../api/blogs";
import { useEffect, useRef, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Helmet } from "react-helmet-async";
import "../styles/blog-detail.css";

export default function BlogDetail() {
  const { getBlogbySlug } = useBlogApi();
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [headings, setHeadings] = useState([]);
  const [activeId, setActiveId] = useState("");
  const [copied, setCopied] = useState(false);
  const progressRef = useRef(null);

  // Reading progress bar + the section being read in the table of contents
  useEffect(() => {
    const onScroll = () => {
      const el = document.querySelector(".bd-article");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (-r.top / total) * 100)) : 0;
      if (progressRef.current) progressRef.current.style.width = `${pct}%`;

      let current = "";
      for (const h of headings) {
        const node = document.getElementById(h.id);
        if (node && node.getBoundingClientRect().top < 160) current = h.id;
      }
      setActiveId(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [post, headings]);

  // Keep the highlighted item visible inside the table of contents list
  useEffect(() => {
    const list = document.querySelector(".bd-toc ol");
    const item = list?.querySelector("li.is-active");
    if (!list || !item) return;
    const top = item.offsetTop - list.offsetTop;
    if (top < list.scrollTop || top + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTo({ top: top - list.clientHeight / 3, behavior: "smooth" });
    }
  }, [activeId]);

  useEffect(() => {
    if (!slug) return;

    const fetchBlog = async () => {
      try {
        setLoading(true);
        const response = await getBlogbySlug(slug);
        console.log("blog--data", response);
        if (response?.status && response?.data) {
          const blogData = { ...response.data };
          const rawHtml =
            blogData.main_content || blogData.meta_description || "";
          const parser = new DOMParser();
          const doc = parser.parseFromString(rawHtml, "text/html");

          // Drop empty paragraphs/line breaks the editor leaves behind
          const isBlank = (n) =>
            n && ((n.nodeType === 3 && !n.textContent.trim()) || n.nodeName === "BR");
          doc.querySelectorAll("p, h2, h3, h4, li").forEach((el) => {
            // strip leading/trailing <br> and blank text inside the element
            while (isBlank(el.lastChild)) el.lastChild.remove();
            while (isBlank(el.firstChild)) el.firstChild.remove();
            const text = el.textContent.trim(); // trim() also strips non-breaking spaces
            if (!text && !el.querySelector("img, iframe, video")) el.remove();
          });

          // Extract headings for TOC
          let selector = "h2";
          if (
            doc.querySelectorAll("h2").length === 0 &&
            doc.querySelectorAll("h3").length > 0
          ) {
            selector = "h3";
          }

          const usedIds = new Set();
          const nodeList = doc.querySelectorAll(selector);
          const headingList = Array.from(nodeList).map((node, index) => {
            const base =
              node.textContent
                .trim()
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, "")
                .replace(/\s+/g, "-")
                .slice(0, 60) || `${selector}-${index + 1}`;

            let id = base;
            let counter = 1;
            while (usedIds.has(id)) {
              id = `${base}-${counter}`;
              counter++;
            }
            usedIds.add(id);
            node.setAttribute("id", id);
            return { id, text: node.textContent.trim(), level: selector };
          });

          blogData.main_content = doc.body.innerHTML;

          setHeadings(headingList);
          setPost(blogData);
        } else {
          setError("No blog data found.");
        }
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError("Blog not found or an error occurred.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  // Show loader
  if (loading) {
    return (
      <div className="blogDetail container">
        <div className="row">
          <div className="col-md-8 col-12">
            <Skeleton height={40} width="80%" />
            <Skeleton width={120} height={15} style={{ margin: "10px 0" }} />
            <Skeleton height={300} borderRadius={10} />
            <Skeleton count={6} />
          </div>
          <div className="col-md-4 col-12">
            <Skeleton height={30} width="70%" />
            <Skeleton count={8} />
          </div>
        </div>
      </div>
    );
  }

  if (error)
    return (
      <div className="container">
        <p>{error}</p>
      </div>
    );
  if (!post)
    return (
      <div className="container">
        <p>No blog found.</p>
      </div>
    );

  // Dynamic meta fields
  const metaTitle = post.meta_tittle || post.title;
  const metaDescription = post.meta_description
    ? post.meta_description.replace(/<[^>]+>/g, "").slice(0, 160)
    : "";
  const metaKeywords = post.meta_keywords || "";
  const featuredImage =
    post.featured_image || "https://perfectwebservices.com/logo512.png";
  const canonicalUrl = `https://perfectwebservices.com/blog/${post.slug}`;
  const plainText = (post.main_content || "").replace(/<[^>]+>/g, " ");
  const readMinutes = Math.max(1, Math.round(plainText.split(/\s+/).filter(Boolean).length / 220));
  const shareUrl = encodeURIComponent(canonicalUrl);
  const shareText = encodeURIComponent(post.title || "");
  const copyLink = () => {
    navigator.clipboard?.writeText(canonicalUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <>
      {/* DYNAMIC META TAGS */}
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="title" content={metaTitle} />
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={metaKeywords} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={featuredImage} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content="Perfect Web Services" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={featuredImage} />
        <meta name="twitter:url" content={canonicalUrl} />

        {/* Canonical */}
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>

      {/*  Blog content */}
      <div className="bd-progress" aria-hidden="true"><span ref={progressRef} /></div>
      <div className="blogDetail bd">
        <div className="container">
          <div className="row g-4 g-lg-5">
            {/* LEFT SIDE */}
            <div className="col-lg-8 col-12">
              <article className="bd-article">
                <header className="bd-header">
                  <Link to="/blog" className="bd-eyebrow">
                    <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> Blog
                  </Link>
                  <h1 className="bd-title">{post.title}</h1>
                  <div className="bd-meta">
                    {post.created_at && (
                      <span><i className="fa-regular fa-calendar" aria-hidden="true"></i>{post.created_at}</span>
                    )}
                    <span><i className="fa-regular fa-clock" aria-hidden="true"></i>{readMinutes} min read</span>
                    {post.author?.name && (
                      <span><i className="fa-regular fa-user" aria-hidden="true"></i>{post.author.name}</span>
                    )}
                  </div>
                </header>

                {post.featured_image && (
                  <figure className="bd-hero">
                    <img src={post.featured_image} alt={post.title} className="img-fluid" />
                  </figure>
                )}

                <div
                  className="blogContent bd-content"
                  dangerouslySetInnerHTML={{
                    __html: post.main_content || post.meta_description || "",
                  }}
                />

                <div className="bd-share">
                  <span>Share this article</span>
                  <div className="bd-share-links">
                    <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                    <a href={`https://x.com/intent/tweet?url=${shareUrl}&text=${shareText}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X"><i className="fa-brands fa-x-twitter"></i></a>
                    <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook"><i className="fa-brands fa-facebook-f"></i></a>
                    <a href={`https://wa.me/?text=${shareText}%20${shareUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp"><i className="fa-brands fa-whatsapp"></i></a>
                    <button type="button" onClick={copyLink} aria-label="Copy link">
                      <i className={copied ? "fa-solid fa-check" : "fa-solid fa-link"}></i>
                    </button>
                  </div>
                </div>

                <aside className="bd-cta">
                  <div>
                    <h2>Planning a project like this?</h2>
                    <p>Talk it through with our team. We’ll tell you what it takes, what it costs, and where to start.</p>
                  </div>
                  <Link to="/aicoderescue/book" className="bd-cta-btn">
                    Book a consultation <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                  </Link>
                </aside>
              </article>
            </div>

            {/* RIGHT SIDE */}
            <div className="col-lg-4 col-12">
              <aside className="blogSidebar bd-sidebar">
                {headings.length > 0 && (
                  <nav className="bd-toc" aria-label="Table of contents">
                    <h2>In this article</h2>
                    <ol>
                      {headings.map((heading, i) => (
                        <li key={heading.id} className={activeId === heading.id ? "is-active" : ""}>
                          <a href={`#${heading.id}`}>
                            <span className="bd-toc-num">{String(i + 1).padStart(2, "0")}</span>
                            <span>{heading.text.replace(/^\s*\d+[.)]\s*/, "")}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}

                <div className="latestAriticles bd-recent">
                  <BlogSidebar />
                </div>
              </aside>
            </div>
          </div>

          {/* AUTHOR SECTION */}
          {post.author && post.author.name ? (
            <Link
              to={`/author/${post.author.name.toLowerCase().replace(/\s+/g, "-")}`}
              state={{ author: post.author }}
              className="bloglinks"
            >
              <div className="authorSection mt-5">
                <div className="about-ah d-flex flex-column">
                  <h4>About author</h4>

                  <div className="authorBox d-flex align-items-start gap-3">
                    <div className="authorImage">
                      <img
                        src={
                          post.author.image || "https://via.placeholder.com/120"
                        }
                        alt={post.author.name}
                        className="img-fluid rounded-circle"
                      />
                    </div>

                    <div className="authorContent">
                      <div className="d-flex gap-3 align-items-center mb-2">
                        <h3 className="authorName">{post.author.name}</h3>

                        <span className=" linker ">
                          <a
                            href={
                              post.author.linkedin || "https://www.linkedin.com/in/paraslatawa/"
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <i className="fa-brands fa-linkedin"></i>
                          </a>
                        </span>
                      </div>

                      {post.author.bio && (
                        <p className="authorBio mb-0">{post.author.bio}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ) : null}
        </div>
      </div>
    </>
  );
}
