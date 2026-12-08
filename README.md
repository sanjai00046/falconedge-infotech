# FalconEdge Infotech — Official Corporate Website

Corporate website for **FalconEdge Infotech** — Digital Marketing, IT Solutions, Software Development, and Technology Services.

## Logo Asset Setup
Before deploying, save your official brand logos inside `assets/images/`:
1. `assets/images/logo-dark.png` — Your white horizontal logo (`FalconEdge Infotech Logo.png` with transparent background) for the dark navy header & footer.
2. `assets/images/favicon.png` — Your falcon monogram emblem (`EDGE TO EXCELLENCE(1).jpg` or `(2).jpg`) cropped to a square icon.

## Contact Form Activation (FormSubmit)
The contact form uses `https://formsubmit.co/ajax/info.falconedge@gmail.com`.
- **Important First-Time Step:** After deploying the site, submit one test message through `contact.html`. FormSubmit will send an activation email to `info.falconedge@gmail.com`. Click **Activate Form** in that email so all subsequent inquiries arrive automatically.

## GitHub Pages Deployment Instructions
1. Create a new public repository on GitHub named `falconedge-infotech` (or connect your custom domain).
2. Upload all project files preserving the exact folder structure (`css/`, `js/`, `assets/images/`).
3. Push the files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial launch of FalconEdge Infotech website"
   git branch -M main
   git remote add origin [https://github.com/](https://github.com/)<your-username>/falconedge-infotech.git
   git push -u origin main