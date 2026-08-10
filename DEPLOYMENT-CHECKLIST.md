# 🚀 Quick Deployment Checklist

Use this checklist to deploy your Homegrown Motors website to production.

---

## ✅ Pre-Deployment (Complete These First)

### 1. Test Locally
```bash
cd "/Users/homegrownentllc/Documents/My Created Apps/Car App/homegrown-motors"
npm run dev
```
- [ ] Visit http://localhost:3000
- [ ] Test all sections scroll correctly
- [ ] Click service cards
- [ ] Fill out and submit contact form
- [ ] Verify you receive the email

### 2. Update Contact Information
- [ ] `components/Hero.tsx` - Line 4 (phone number)
- [ ] `components/ContactForm.tsx` - Lines 63-64 (phone & email)
- [ ] `components/Footer.tsx` - Lines 2-3 (phone & email)

Replace `"123-456-7890"` with your real number!

### 3. Environment Variables Are Set
- [ ] `.env.local` exists with EmailJS credentials
- [ ] Service ID: `service_3c78lbs`
- [ ] Template ID: `template_3c38xw`
- [ ] Public Key: `Uc3BMuaNIld8Ijg-`

---

## 📦 GitHub Deployment (Follow GITHUB-DEPLOY.md)

### Quick Commands:
```bash
cd "/Users/homegrownentllc/Documents/My Created Apps/Car App/homegrown-motors"

# Initialize and add files
git init
git add .
git commit -m "Initial commit: Homegrown Motors website"

# Set branch name
git branch -M main

# Add your GitHub repo (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/homegrown-motors.git

# Push to GitHub
git push -u origin main
```

### Checklist:
- [ ] Created GitHub repository
- [ ] Copied repository URL
- [ ] Ran all git commands above
- [ ] Verified code on GitHub
- [ ] Confirmed `.env.local` is NOT visible on GitHub

---

## 🌐 Vercel Deployment (Follow VERCEL-DEPLOY.md)

### Steps:
1. [ ] Go to [vercel.com](https://vercel.com)
2. [ ] Sign up with GitHub
3. [ ] Import `homegrown-motors` repository
4. [ ] **BEFORE DEPLOYING:** Add environment variables:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID` = `service_3c78lbs`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` = `template_3c38xw`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` = `Uc3BMuaNIld8Ijg-`
5. [ ] Click Deploy
6. [ ] Wait for build to complete
7. [ ] Visit your live site

---

## 🧪 Post-Deployment Testing

### On Your Live Site:
- [ ] Open site on desktop
- [ ] Open site on mobile
- [ ] Test call button (should dial on phone)
- [ ] Click each service card
- [ ] Fill out contact form completely
- [ ] Submit form
- [ ] Check for success message
- [ ] **CHECK YOUR EMAIL** for the form submission
- [ ] Test email link in footer
- [ ] Scroll through all sections

---

## 🎯 Final Steps

### If Everything Works:
- [ ] Bookmark your live URL
- [ ] Bookmark Vercel dashboard
- [ ] Share website with friends/family for feedback
- [ ] Add URL to Google My Business
- [ ] Add URL to Facebook/Instagram
- [ ] Print on business cards

### If Form Doesn't Work:
1. Check Vercel environment variables are correct
2. Log in to EmailJS dashboard - verify service is active
3. Check browser console for errors (F12)
4. Try sending a test email from EmailJS dashboard
5. Verify template fields match: name, phone, email, service, year, make, model, message

---

## 📁 Important URLs

**Save these links:**

- **Local Dev:** http://localhost:3000
- **GitHub Repo:** https://github.com/YOUR_USERNAME/homegrown-motors
- **Vercel Dashboard:** https://vercel.com/dashboard
- **Live Site:** https://your-project.vercel.app (you'll get this after deployment)
- **EmailJS Dashboard:** https://dashboard.emailjs.com

---

## 🔄 Making Updates Later

### Update Code:
```bash
# Make your changes in code editor
# Test locally: npm run dev

# Commit and push
git add .
git commit -m "Describe your changes"
git push
```

**Vercel automatically redeploys when you push to GitHub!**

### Update Environment Variables:
1. Go to Vercel dashboard
2. Settings → Environment Variables
3. Edit the variables
4. Redeploy from Deployments tab

---

## 💰 Costs Summary

**FREE:**
- ✅ Vercel hosting
- ✅ GitHub repository
- ✅ EmailJS (100 emails/month)
- ✅ SSL certificate
- ✅ Automatic deployments

**Optional Paid:**
- Domain name: ~$10-15/year
- EmailJS Pro: $20/month (if you need more than 100 emails)

**Total Cost: $0/month** 🎉

---

## 🆘 Need Help?

**Detailed Guides:**
- See `GITHUB-DEPLOY.md` for GitHub setup
- See `VERCEL-DEPLOY.md` for Vercel deployment
- See `README.md` for code customization

**Common Issues:**
- Form not working → Check Vercel environment variables
- Build failed → Check Vercel logs in dashboard
- 404 error → Hard refresh (Ctrl+Shift+R)

---

## ⚡ Quick Reference

**Start dev server:**
```bash
npm run dev
```

**Build for production:**
```bash
npm run build
```

**Push to GitHub:**
```bash
git add .
git commit -m "Your message"
git push
```

**Where to update:**
- Phone/Email → `components/Hero.tsx`, `ContactForm.tsx`, `Footer.tsx`
- Services → `components/Services.tsx`
- Cars → `data/cars.json`
- Colors → `app/globals.css`

---

**You're all set! Follow the checklists above to get your site live! 🚀**
