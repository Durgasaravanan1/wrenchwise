import { Helmet } from 'react-helmet-async';

export function SEO({ 
  title = "Wrench Wise - Engineering Education Platform",
  description = "Master Industry-Relevant Skills in Software, AI, and Mechanical Engineering. Empowering engineers with career-focused, project-based education.",
  image = "https://wrench-wise.com/og-image.jpg", // Update with your actual domain and image
  url = "https://wrench-wise.com",
  type = "website",
  keywords = "engineering education, CFD tools, mechanical engineering, computer science, AI ML courses, bootcamp"
}) {
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph Tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="Wrench Wise" />
      
      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Additional Meta Tags */}
      <link rel="canonical" href={url} />
    </Helmet>
  );
}
