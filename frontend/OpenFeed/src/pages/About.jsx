import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const About = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#d1dbe4]">
      <div className="max-w-2xl bg-white shadow-lg rounded-2xl p-8 text-center">
        {/* Project Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">About <span className="text-[#194a7a]">OpenFeed</span></h1>

        <p className="text-gray-600 mb-6 leading-relaxed">
            OpenFeed is a full-stack web application built using the 
            <span className="font-medium"> MERN stack (MongoDB, Express.js, React, and Node.js)</span>. 
            The home page displays all members' posts, and by clicking on a post you can read its content 
            and see who posted it. To create or save posts, users must log in. Once logged in, you have 
            access to a <span className="font-medium">My Posts</span> page where you can view, edit, and 
            delete only your own posts. There is also a <span className="font-medium">Saved</span> page 
            where you can view all your saved posts and unsave them whenever you like.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mb-2">Developer</h2>
        <p className="text-[#194a7a] font-bold mb-6">Jaswanth M</p>

        <div className="flex justify-center space-x-6">
          <a
            href="https://www.linkedin.com/in/YOUR-LINKEDIN-USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 transition text-2xl"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/YOUR-GITHUB-USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-800 hover:text-black transition text-2xl"
          >
            <FaGithub />
          </a>
          <a
            href="mailto:yourname@gmail.com"
            className="text-red-600 hover:text-red-800 transition text-2xl"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;