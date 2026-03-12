# Open Graph & SEO Implementation - Wrench Wise

## ✅ Completed Setup

### 1. Core Setup
- ✅ Added `HelmetProvider` in `src/main.jsx`
- ✅ Created reusable `SEO` component in `src/components/SEO/SEO.jsx`

### 2. Pages with SEO Tags Added

#### Main Pages
1. **Home Page** (`src/pages/home.jsx`)
   - URL: https://wrench-wise.com
   - Focus: Engineering education platform overview

2. **CSE Domain** (`src/pages/domain/csepage.jsx`)
   - URL: https://wrench-wise.com/domains/cse
   - Focus: Computer Science programs, Full Stack, AI/ML

3. **Mechanical Engineering** (`src/pages/domain/mechanical/mechanicalmain.jsx`)
   - URL: https://wrench-wise.com/mechanicalmain
   - Focus: Mechanical engineering programs

#### CFD Tools (High-value pages)
4. **Y+ Calculator** (`src/components/mech-tools/y_plus_calculator/y_plus_calculator.jsx`)
   - URL: https://wrench-wise.com/cfd-tools/y-plus-calculator
   - Focus: CFD mesh boundary layer calculations

5. **Turbulence Calculator** (`src/components/mech-tools/turbulence-calculator/turbulence-calculator.jsx`)
   - URL: https://wrench-wise.com/cfd-tools/turbulence-calculator
   - Focus: Turbulence boundary conditions (k, ε, ω)

6. **Boundary Conditions Toolbox** (`src/components/mech-tools/boundary-conditions-toolbox/condition-toolbox.jsx`)
   - URL: https://wrench-wise.com/cfd-tools/toolbox
   - Focus: OpenFOAM BC generator

#### Course Pages
7. **Mechanical Bootcamp** (`src/pages/Bootcampmech/Home.jsx`)
   - URL: https://wrench-wise.com/mech/bootcamp
   - Focus: CFD & Simulation training bootcamp

8. **AI/ML Course** (`src/components/AIML/AIML.jsx`)
   - URL: https://wrench-wise.com/course/aiml
   - Focus: AI & Machine Learning course

## 📋 SEO Component Features

Each page now includes:
- ✅ Page Title (optimized for search)
- ✅ Meta Description
- ✅ Keywords
- ✅ Open Graph tags (og:title, og:description, og:image, og:url, og:type)
- ✅ Twitter Card tags
- ✅ Canonical URL

## 🎯 How to Add SEO to More Pages

```jsx
// 1. Import SEO component
import { SEO } from "../components/SEO/SEO";

// 2. Add inside your component's return statement
return (
  <div>
    <SEO 
      title="Your Page Title - Wrench Wise"
      description="Your page description (150-160 characters)"
      url="https://wrench-wise.com/your-page-url"
      keywords="keyword1, keyword2, keyword3"
    />
    {/* Rest of your page content */}
  </div>
);
```

## 📝 Remaining Pages to Add SEO (Optional)

If you want to add SEO to more pages:

### High Priority
- `/programs/full-stack` - Full Stack Development program
- `/contact` - Contact page
- `/about` - About Us page
- `/institute` - For Institutions page

### Medium Priority
- `/cfd-tools/mesh-refinement` - Mesh Refinement tool
- `/cfd-tools/mesh-layer-calculator` - Mesh Layer Calculator
- `/cfd-tools/convection-diffusion-solver` - Convection Diffusion Solver
- `/mechanical/design` - Design Engineering
- `/mechanical/simulation` - Simulation & Analysis
- `/mechanical/manufacturing` - Manufacturing & Quality

### Low Priority
- `/books` - Books page
- `/bootcamp` - General bootcamp page
- Legal pages (Terms, Privacy, Refund)

## 🖼️ Important: Add OG Image

Currently using placeholder: `https://wrench-wise.com/og-image.jpg`

**Action Required:**
1. Create a 1200x630px image for Open Graph
2. Upload to `public/og-image.jpg`
3. Update the default image URL in `src/components/SEO/SEO.jsx`

You can also create page-specific images:
```jsx
<SEO 
  image="https://wrench-wise.com/images/cfd-tools-og.jpg"
  // ... other props
/>
```

## 🧪 Testing Your SEO

### Test Open Graph Tags:
1. **Facebook Debugger**: https://developers.facebook.com/tools/debug/
2. **Twitter Card Validator**: https://cards-dev.twitter.com/validator
3. **LinkedIn Post Inspector**: https://www.linkedin.com/post-inspector/

### Test General SEO:
1. View page source (Ctrl+U) and check meta tags
2. Use browser extensions like "META SEO inspector"
3. Google Search Console

## 📊 SEO Best Practices Applied

✅ Unique titles for each page
✅ Descriptive meta descriptions (150-160 chars)
✅ Relevant keywords
✅ Canonical URLs to avoid duplicate content
✅ Open Graph for social sharing
✅ Twitter Cards for Twitter sharing

## 🚀 Next Steps

1. **Add OG images** for each major page
2. **Test all pages** with Facebook/Twitter debuggers
3. **Submit sitemap** to Google Search Console
4. **Monitor** search rankings and social shares
5. **Add structured data** (JSON-LD) for rich snippets (optional)
