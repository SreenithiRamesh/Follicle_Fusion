import React from 'react';
import { Link } from 'react-router-dom';

const BlogPage = () => {
  const blogs = [
    {
      id: 1,
      title: 'Top Remedies for Hair Loss',
      excerpt: 'Hair fall can be controlled with natural remedies. Learn how...',
      image: 'https://source.unsplash.com/600x400/?hair,remedy',
    },
    {
      id: 2,
      title: 'How Weather Affects Your Scalp',
      excerpt: 'Pollution and weather can trigger dandruff and dryness...',
      image: 'https://source.unsplash.com/600x400/?weather,hair',
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-800">Latest Blog Posts</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {blogs.map((post) => (
          <div key={post.id} className="bg-white shadow-md rounded-lg overflow-hidden">
            <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
              <p className="text-gray-700 mb-4">{post.excerpt}</p>
              <Link to={`/blog/${post.id}`} className="text-blue-600 hover:underline">Read More</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
