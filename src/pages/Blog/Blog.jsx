import React from "react";
import { BlogGrid, BlogCard } from "./Blog.styled";
import { blogData } from "./Data";

function Blog({ limit }) {
  const data = limit ? blogData.slice(0, limit) : blogData;

  return (
    <BlogGrid>
      {data.map((item) => (
        <BlogCard key={item.id}>
          <img src={item.image} alt={item.title} />

          <div className="content">
            <h3>{item.title}</h3>

            <div className="bottom">
              <span>{item.date}</span>
              <span className="arrow">↗</span>
            </div>
          </div>
        </BlogCard>
      ))}
    </BlogGrid>
  );
}

export default Blog;
