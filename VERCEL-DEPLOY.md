# Vercel Deployment Guide

Deploy your Homegrown Motors website to Vercel for FREE with automatic HTTPS, CDN, and unlimited bandwidth.

## Prerequisites
- ✅ Code pushed to GitHub (see GITHUB-DEPLOY.md)
- ✅ EmailJS credentials ready:
  - Service ID: `service_3c78lbs`
  - Template ID: `template_3c38xw`
  - Public Key: `Uc3BMuaNIld8Ijg-`

---

## Step 1: Create Vercel Account

1. **Go to Vercel:**
   - Navigate to [vercel.com](https://vercel.com)

2. **Sign Up with GitHub:**
   - Click **"Sign Up"**
   - Select **"Continue with GitHub"**
   - Authorize Vercel to access your GitHub account
   - This creates a free Vercel account linked to your GitHub

---

## Step 2: Import Your Project

1. **Import Repository:**
   - After logging in, click **"Add New..."** → **"Project"**
   - You'll see a list of your GitHub repositories
   - Find **"homegrown-motors"** and click **"Import"**

2. **Configure Project:**
   - **Framework Preset:** Next.js (should auto-detect)
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** `npm run build` (leave as default)
   - **Output Directory:** `.next` (leave as default)
   - **Install Command:** `npm install` (leave as default)

   **DO NOT DEPLOY YET!** Click **"Environment Variables"** first.

---

## Step 3: Add Environment Variables (CRITICAL!)

This is the most important step! Your contact form won't work without these.

### Add Each Variable:

1. **Click "Environment Variables" section** (expand if collapsed)

2. **Add Variable 1:**
   - **Key:** `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - **Value:** `service_3c78lbs`
   - Click **"Add"**

3. **Add Variable 2:**
   - **Key:** `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - **Value:** `template_3c38xw`
   - Click **"Add"**

4. **Add Variable 3:**
   - **Key:** `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
   - **Value:** `Uc3BMuaNIld8Ijg-`
   - Click **"Add"**

### Verify All Three Variables:
```
✅ NEXT_PUBLIC_EMAILJS_SERVICE_ID = service_3c78lbs
✅ NEXT_PUBLIC_EMAILJS_TEMPLATE_ID = template_3c38xw
✅ NEXT_PUBLIC_EMAILJS_PUBLIC_KEY = Uc3BMuaNIld8Ijg-
```

**Environment:** Leave as "Production" (all selected by default)

---

## Step 4: Deploy!

1. **Click "Deploy"** button
2. **Wait for build** (usually takes 1-2 minutes)
3. You'll see:
   - 🔨 Building...
   - ⚡ Assigning domain...
   - ✅ Deployment completed!

4. **Click "Visit"** or the URL shown

---

## Step 5: Test Your Live Site

### Your URLs:
You'll get a free URL like:
- `https://homegrown-motors.vercel.app`
- `https://homegrown-motors-username.vercel.app`

### Test Checklist:

Visit your site and test:

1. **Hero Section:**
   - [ ] Phone number shows correctly
   - [ ] "Call Now" button works (should open phone dialer on mobile)
   - [ ] "Message Me" scrolls to contact form

2. **Services Section:**
   - [ ] All 6 service cards display
   - [ ] Cards highlight when clicked
   - [ ] Clicking a card scrolls to contact form
   - [ ] Selected service shows in form

3. **Contact Form - MOST IMPORTANT:**
   - [ ] Fill out all fields
   - [ ] Select a service from the cards above
   - [ ] Submit the form
   - [ ] Should see green success message
   - [ ] Check your email (the one you configured in EmailJS)
   - [ ] You should receive the form data!

4. **Cars Section:**
   - [ ] Car cards display with placeholder images
   - [ ] Prices show correctly
   - [ ] "For Sale" / "For Rent" badges show

5. **Footer:**
   - [ ] Phone and email links work
   - [ ] All text displays correctly

6. **Mobile Test:**
   - [ ] Open on your phone
   - [ ] Everything should be responsive
   - [ ] Touch targets work

---

## Step 6: Custom Domain (Optional)

### Add Your Own Domain:

1. **Buy a domain** (optional):
   - Namecheap, GoDaddy, Google Domains, etc.
   - Example: `homegrownmotors.com` ($10-15/year)

2. **In Vercel Dashboard:**
   - Go to your project
   - Click **"Settings"** → **"Domains"**
   - Click **"Add"**
   - Enter your domain: `homegrownmotors.com`
   - Follow the DNS setup instructions

3. **Configure DNS:**
   - Log in to your domain registrar
   - Add the DNS records Vercel provides
   - Wait 5-10 minutes for DNS propagation

4. **SSL Certificate:**
   - Vercel automatically provides free SSL
   - Your site will have `https://` (secure)

---

## Automatic Deployments

**Great news!** Every time you push to GitHub, Vercel automatically redeploys.

### Workflow:

1. **Make changes locally**
2. **Test:** `npm run dev`
3. **Commit:**
   ```bash
   git add .
   git commit -m "Updated services section"
   git push
   ```
4. **Vercel automatically:**
   - Detects the push
   - Builds your site
   - Deploys the new version
   - Usually takes 1-2 minutes

5. **Check deployment:**
   - Go to Vercel dashboard
   - See the new deployment status
   - Visit your live site to see changes

---

## Managing Deployments

### Vercel Dashboard:

**Access:** [vercel.com/dashboard](https://vercel.com/dashboard)

**Features:**
- **Deployments:** See all past deployments
- **Analytics:** View visitor stats (free tier)
- **Logs:** Debug any issues
- **Environment Variables:** Update your EmailJS keys
- **Domains:** Manage custom domains
- **Settings:** Project configuration

---

## Updating Environment Variables

If you need to change EmailJS credentials later:

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click **"Settings"** → **"Environment Variables"**
4. Edit or add new variables
5. **Important:** Redeploy after changing:
   - Go to **"Deployments"**
   - Click **"..."** on latest deployment
   - Select **"Redeploy"**

---

## Troubleshooting

### Contact Form Not Working:

**Check:**
1. Environment variables are set correctly in Vercel
2. EmailJS service is active in EmailJS dashboard
3. Open browser console (F12) for errors
4. Verify template in EmailJS matches field names

**Test EmailJS credentials:**
- Log in to [emailjs.com](https://www.emailjs.com)
- Check that service is "Active"
- Verify template exists
- Test template with their tester

### Build Failed:

**Common fixes:**
1. Check build logs in Vercel dashboard
2. Make sure `package.json` is in root directory
3. Try rebuilding: Deployments → ... → Redeploy
4. Check that all npm packages installed locally

### Site Shows Old Version:

**Clear cache:**
1. Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
2. Clear browser cache
3. Try incognito/private window
4. Check Vercel dashboard - deployment might still be building

### 404 Error:

- Make sure GitHub repository updated
- Check that `app/page.tsx` exists
- Verify Next.js version in `package.json`

---

## Performance Tips

### After Deployment:

1. **Test Speed:**
   - Use [PageSpeed Insights](https://pagespeed.web.dev/)
   - Should score 90+ on all metrics

2. **Optimize Images:**
   - Replace placeholder car images with real photos
   - Use WebP format for better performance
   - Keep images under 200KB each

3. **Monitor Analytics:**
   - Enable Vercel Analytics (free)
   - Track visitor behavior
   - See which services get most clicks

---

## Costs

### Free Forever:
- ✅ Hosting on Vercel
- ✅ Unlimited bandwidth
- ✅ Automatic HTTPS/SSL
- ✅ CDN (global fast loading)
- ✅ Automatic deployments
- ✅ 100GB bandwidth per month
- ✅ EmailJS (100 emails/month free tier)

### Optional Paid:
- Domain name (~$10-15/year)
- EmailJS Pro (if you need more than 100 emails/month)
- Vercel Pro (only if you need more analytics)

**Your site will cost $0/month to run!**

---

## Post-Deployment Checklist

After your site is live:

- [ ] Test contact form and receive test email
- [ ] Update Google My Business with new website URL
- [ ] Share link on Facebook/Instagram
- [ ] Add URL to business cards
- [ ] Set up Google Analytics (optional)
- [ ] Submit site to Google Search Console
- [ ] Test on multiple devices (phone, tablet, desktop)
- [ ] Ask friends/family to test the contact form
- [ ] Bookmark Vercel dashboard for quick access
- [ ] Save EmailJS dashboard link

---

## Support & Resources

**Vercel Documentation:**
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Environment Variables](https://vercel.com/docs/environment-variables)
- [Custom Domains](https://vercel.com/docs/custom-domains)

**EmailJS Documentation:**
- [Getting Started](https://www.emailjs.com/docs/)
- [Troubleshooting](https://www.emailjs.com/docs/faq/)

**Your Project:**
- Local: `http://localhost:3000`
- Live: `https://your-project.vercel.app`
- GitHub: `https://github.com/yourusername/homegrown-motors`
- Vercel Dashboard: [vercel.com/dashboard](https://vercel.com/dashboard)

---

## Next Steps

1. **Test everything thoroughly**
2. **Update contact information** (replace placeholder phone number)
3. **Add real car photos** (if using cars section)
4. **Share your new website!**
5. **Monitor form submissions**
6. **Update content as needed**

---

**Congratulations! Your Homegrown Motors website is now live! 🎉🚗**
