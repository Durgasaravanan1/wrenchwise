# Open Graph Image Guide

## Image Specifications

### Required Dimensions
- **Recommended Size**: 1200 x 630 pixels
- **Minimum Size**: 600 x 315 pixels
- **Aspect Ratio**: 1.91:1
- **File Format**: JPG or PNG
- **Max File Size**: < 8 MB (ideally < 300 KB for fast loading)

## Design Tips

### What to Include
1. **Wrench Wise Logo** - Top left or center
2. **Page Title** - Large, readable text
3. **Tagline/Description** - Brief subtitle
4. **Brand Colors** - Use your emerald (#18A0B9) and cyan (#00BF63)
5. **Visual Element** - Icon or illustration related to the page

### Text Guidelines
- **Main Title**: 40-60pt font size
- **Subtitle**: 24-32pt font size
- **Keep text in "safe zone"**: 1200x630 with 100px padding on all sides
- **High contrast**: Dark text on light background or vice versa

## Example Images to Create

### 1. Default OG Image (og-image.jpg)
```
┌─────────────────────────────────────┐
│  [Wrench Wise Logo]                 │
│                                     │
│     Built by Engineers,             │
│     Designed for Your Future        │
│                                     │
│  Master Industry-Relevant Skills    │
│  in Software, AI & Mechanical Eng   │
│                                     │
│  wrench-wise.com                    │
└─────────────────────────────────────┘
```

### 2. CFD Tools OG Image (cfd-tools-og.jpg)
```
┌─────────────────────────────────────┐
│  [Wrench Wise Logo]    [CFD Icon]   │
│                                     │
│     Free CFD Tools                  │
│     for Engineers                   │
│                                     │
│  Y+ Calculator • Turbulence • BC    │
│  OpenFOAM • ANSYS Fluent            │
│                                     │
│  wrench-wise.com/cfd-tools          │
└─────────────────────────────────────┘
```

### 3. Bootcamp OG Image (bootcamp-og.jpg)
```
┌─────────────────────────────────────┐
│  [Wrench Wise Logo]                 │
│                                     │
│     Mechanical Engineering          │
│     Bootcamp                        │
│                                     │
│  CFD • FEA • CAD • Simulation       │
│  Industry-Ready Training            │
│                                     │
│  wrench-wise.com/mech/bootcamp      │
└─────────────────────────────────────┘
```

## Tools to Create OG Images

### Free Tools
1. **Canva** - https://www.canva.com
   - Template: "Facebook Post" (1200x630)
   - Easy drag-and-drop interface

2. **Figma** - https://www.figma.com
   - Professional design tool
   - Free for personal use

3. **Adobe Express** - https://www.adobe.com/express
   - Quick templates
   - Free tier available

### Quick Online Generators
1. **OG Image Generator** - https://og-image.vercel.app
2. **Social Image Generator** - https://www.bannerbear.com

## File Naming Convention

```
public/
  ├── og-image.jpg              (Default/Home)
  ├── og-cse.jpg                (CSE Domain)
  ├── og-mechanical.jpg         (Mechanical Domain)
  ├── og-cfd-tools.jpg          (CFD Tools)
  ├── og-bootcamp.jpg           (Bootcamp)
  └── og-aiml.jpg               (AI/ML Course)
```

## After Creating Images

1. Upload images to `public/` folder
2. Update SEO component with correct image paths:

```jsx
<SEO 
  image="https://wrench-wise.com/og-cfd-tools.jpg"
  // ... other props
/>
```

3. Test with Facebook Debugger:
   - https://developers.facebook.com/tools/debug/
   - Enter your URL
   - Click "Scrape Again" to refresh cache

## Color Palette Reference

```css
Primary Green: #18A0B9
Secondary Green: #00BF63
Emerald: #10B981
Cyan: #06B6D4
Gray: #6B7280
Dark: #1F2937
```

## Example Canva Template Search Terms
- "Facebook Post 1200x630"
- "Social Media Banner"
- "LinkedIn Post"
- "Open Graph Image"
- "Website Preview Card"
