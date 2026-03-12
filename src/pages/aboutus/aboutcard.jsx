import React, { useEffect } from "react";

export default function AboutCard() {

  useEffect(() => {
    // Title
    document.title = "About Wrench Wise – Transforming Engineering Education";

    // Helper to update or create meta
    const setMetaTag = (name, content, property = false) => {
      let element;

      if (property) {
        element = document.querySelector(`meta[property='${name}']`);
      } else {
        element = document.querySelector(`meta[name='${name}']`);
      }

      if (!element) {
        element = document.createElement("meta");
        if (property) {
          element.setAttribute("property", name);
        } else {
          element.setAttribute("name", name);
        }
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    // Standard Meta
    setMetaTag(
      "description",
      "Learn how Wrench Wise empowers students with practical, industry-driven engineering education built on real-world projects, mentorship, and hands-on mastery."
    );

    setMetaTag(
      "keywords",
      "about Wrench Wise, engineering education India, industry ready engineers, EdTech company India, practical learning platform"
    );

    // Open Graph
    setMetaTag(
      "og:title",
      "About Wrench Wise – Transforming Engineering Education",
      true
    );

    setMetaTag(
      "og:description",
      "Learn how Wrench Wise empowers students with practical, industry-driven engineering education built on real-world projects, mentorship, and hands-on mastery.",
      true
    );

    setMetaTag("og:type", "website", true);
    setMetaTag("og:url", "https://yourdomain.com/about", true);
    setMetaTag("og:image", "https://yourdomain.com/og-about.jpg", true);

  }, []);

  return (
    <section
      aria-label="Call-to-action hero — Wrench Wise"
      className="w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20"
      style={{ backgroundColor: "#ffffff" }}
    >
      <div
        className="mx-auto rounded-2xl shadow-2xl"
        style={{
          background: "linear-gradient(180deg, #05c066 0%, #0097b2 100%)",
          maxWidth: "1100px",
        }}
      >
        <div className="px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-20 text-center text-white">
          <h1 className="font-extrabold mx-auto leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-[2.3rem] max-w-4xl">
            <span className="block">
              We don't prepare students to face the future
            </span>
            <span className="block mt-2 sm:mt-3">
              We prepare them to own the future.
            </span>
          </h1>

          <p className="mt-4 sm:mt-6 font-semibold text-white/95 text-base sm:text-lg md:text-xl">
            Don't just Graduate. Dominate.
          </p>
        </div>
      </div>
    </section>
  );
}