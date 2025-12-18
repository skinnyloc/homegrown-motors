# Homegrown Motors LLC - Website

A modern, responsive single-page website for a mobile mechanic and roadside assistance business serving Southwest Florida.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **Tailwind CSS v4**
- **TypeScript**
- **EmailJS** (for contact form)

## Features

- **Hero Section** - Eye-catching landing with call-to-action buttons
- **Services Section** - Interactive service cards (Oil Change, Brake Pads, Diagnostics, etc.)
- **Contact Form** - Vehicle info + message form with EmailJS integration
- **Cars Section** - Display cars for sale/rent with JSON-based data
- **Footer** - Business info and contact details
- **Responsive Design** - Mobile-first, works on all devices
- **Smooth Scrolling** - Seamless navigation between sections
- **SEO Optimized** - Proper meta tags and semantic HTML

## Local Setup

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation Steps

1. **Navigate to the project directory:**
   ```bash
   cd homegrown-motors
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env.local`:
     ```bash
     cp .env.example .env.local
     ```
   - Update the EmailJS credentials in `.env.local` (see EmailJS Setup section below)

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## EmailJS Setup

To enable the contact form, you need to set up EmailJS (FREE tier):

1. **Create an EmailJS account:**
   - Go to [https://www.emailjs.com/](https://www.emailjs.com/)
   - Sign up for a free account

2. **Create an Email Service:**
   - In the EmailJS dashboard, go to "Email Services"
   - Click "Add New Service"
   - Choose your email provider (Gmail, Outlook, etc.)
   - Follow the setup instructions
   - Copy the **Service ID**

3. **Create an Email Template:**
   - Go to "Email Templates"
   - Click "Create New Template"
   - Use this template structure:
     ```
     New service request from {{name}}

     Service: {{service}}
     Phone: {{phone}}
     Email: {{email}}

     Vehicle: {{year}} {{make}} {{model}}

     Description:
     {{description}}
     ```
   - Copy the **Template ID**

4. **Get your Public Key:**
   - Go to "Account" → "General"
   - Copy your **Public Key**

5. **Update `.env.local`:**
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

6. **Restart the dev server** after updating environment variables

## Customization Guide

### Updating Phone Number & Email

Edit the following files:
- `components/Hero.tsx` - Line 4
- `components/ContactForm.tsx` - Lines 62-63
- `components/Footer.tsx` - Lines 2-3

### Editing Services

Edit `components/Services.tsx`:
- Modify the `services` array (lines 15-48)
- Add/remove service cards as needed

### Managing Cars for Sale/Rent

1. **Edit car data:**
   - Open `data/cars.json`
   - Add, edit, or remove car entries
   - Structure:
     ```json
     {
       "id": 1,
       "title": "2015 Honda Civic",
       "price": "$8,500",
       "status": "For Sale",
       "description": "Clean title, low mileage...",
       "images": ["/cars/car-image.jpg"]
     }
     ```

2. **Add car images:**
   - Place images in `public/cars/` folder
   - Update the `images` array in `cars.json`
   - Supported formats: JPG, PNG, WebP
   - Recommended size: 800x600px

3. **To hide the Cars section:**
   - Set the `cars.json` to an empty array: `[]`
   - The section won't display if no cars are listed

### Changing Colors

Edit `app/globals.css`:
```css
:root {
  --primary-red: #DC2626;  /* Main red color */
  --dark-red: #991B1B;     /* Darker red */
  --light-red: #FEE2E2;    /* Light red */
}
```

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/homegrown-motors.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Add environment variables in Vercel dashboard:
     - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
     - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
     - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
   - Click "Deploy"

3. **Your site will be live in minutes!**

### Deploy to Other Platforms

This is a standard Next.js app and can be deployed to:
- Netlify
- Railway
- DigitalOcean
- AWS Amplify
- Any platform supporting Node.js

## Project Structure

```
homegrown-motors/
├── app/
│   ├── globals.css       # Global styles & Tailwind config
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Main page (imports all components)
├── components/
│   ├── Hero.tsx          # Hero section with CTA
│   ├── Services.tsx      # Service cards
│   ├── ContactForm.tsx   # Contact form with EmailJS
│   ├── CarsSection.tsx   # Cars for sale/rent
│   └── Footer.tsx        # Footer
├── data/
│   └── cars.json         # Car listings data
├── public/
│   └── cars/             # Car images
├── .env.example          # Environment variables template
└── README.md            # This file
```

## Build for Production

```bash
npm run build
npm start
```

## Troubleshooting

### Contact form not working
- Check that EmailJS environment variables are set correctly
- Verify EmailJS service is active in your dashboard
- Check browser console for errors

### Images not loading
- Ensure images are in `public/cars/` folder
- Check that paths in `cars.json` start with `/cars/`
- Verify image file extensions match

### Build errors
- Run `npm install` to ensure all dependencies are installed
- Clear `.next` folder: `rm -rf .next`
- Try `npm run build` again

## License

All rights reserved - Homegrown Motors LLC

## Support

For questions or issues, contact: info@homegrownmotors.com
