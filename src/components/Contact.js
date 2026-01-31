import React from "react";
import "./Contact.css";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact-section" id="contact">

      {/* Background glow */}
      <div className="bg-circle pink"></div>
      <div className="bg-circle blue"></div>

      {/* Title */}
      <h2 className="contact-title">
        Let’s <span>Connect</span>
      </h2>
      <p className="contact-subtitle">
        You can reach me via social platforms or send me a message directly 🚀
      </p>

      {/* Social Links */}
      <div className="social-links">
        <a
          href="https://github.com/manimegalai1728"
          target="_blank"
          rel="noreferrer"
          className="social-card"
        >
          <FaGithub /> GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/manimegalai1728/"
          target="_blank"
          rel="noreferrer"
          className="social-card"
        >
          <FaLinkedin /> LinkedIn
        </a>

        <a
          href="https://leetcode.com/u/manimegalai1728/"
          target="_blank"
          rel="noreferrer"
          className="social-card"
        >
          <FaCode /> LeetCode
        </a>
      </div>

      {/* Contact Form */}
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea rows="4" placeholder="Your Message" required></textarea>

        <button type="submit">Send Message</button>
      </form>

    </section>
  );
};

export default Contact;
