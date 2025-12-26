import React from "react";
import Breadcrumbs from "../../components/Breadcrumb/Breadcrumbs";
import Blog from "../../components/Blog/Blog";
import { blogData } from "../../components/Blog/Data";

const BlogPage = () => {
  const crumbs = [
    { name: "Главная", path: "/" },
    { name: "Блог", path: "/blog" },
  ];

  return (
    <section className="container">
      <Breadcrumbs crumbs={crumbs} />
      <h1 style={{ fontSize: "48px", margin: "24px 0 40px" }}>
        Блог
      </h1>

      <Blog data={blogData} />
    </section>
  );
};

export default BlogPage;
