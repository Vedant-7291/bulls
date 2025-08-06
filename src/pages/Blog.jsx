import React from "react";
import people from "../assets/images/people.jpg";
import blogb from "../assets/images/blogb.png"; 

const BlogCard = ({ title }) => (
  <div className="rounded overflow-hidden shadow-lg bg-white transform transition duration-300 hover:scale-105 h-full flex flex-col">
    <div className="relative flex-grow w-full aspect-[4/3] overflow-hidden">
      <img 
        src={people} 
        alt={title} 
        className="w-full h-full object-cover min-w-full min-h-full" 
      />
      <div className="absolute bottom-0 w-full h-12 bg-gradient-to-t from-[#a33005] to-transparent" />
    </div>
    <div className="-mt-4 bg-[#a33005] text-white p-4 pt-6">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm">
        This is a short preview of the blog. Discover insights, tips, and updates from our latest articles to keep you informed and inspired.
      </p>
    </div>
  </div>
);

const Blog = () => {
  const cards = Array.from({ length: 9 }, (_, i) => `Blog Post ${i + 1}`);

  return (
    <>
      <img
        src={blogb}
        alt="Blog Banner"
        className="w-full h-auto object-cover"
      />

      {/* Blog Cards Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-[#a33005] mb-10">
          Latest Blog Posts <span className="block text-lg font-normal text-[#a33005]/80 mt-2">Stay updated with our recent news and articles, </span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((title, index) => (
            <BlogCard key={index} title={title} />
          ))}
        </div>
      </section>
    </>
  );
};

export default Blog;