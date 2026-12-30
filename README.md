# Abdulrahman Muhammad Dauda: Portfolio

Plain HTML, CSS and JavaScript. No build step.

## Open and run
1. In Visual Studio Code choose **File > Open Folder** and select `abdulrahman-portfolio`.
2. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.
   You can also double-click `index.html`.

Editing controls (upload, replace, remove) appear when you run it on your computer.
On the live site they are hidden; adding `?edit` to the address shows them.
This is not a password: anything a visitor selects stays in their own browser only.

## Your contact details (do this first)
Fill in `PROFILE` at the top of `js/projects.js`. Until you add an email, the contact form cannot send.

## Profile photograph
Save it as `assets/images/profile.jpg` (portrait, about 800 x 960), then set
`photo: 'assets/images/profile.jpg'` in `PROFILE` in `js/projects.js`.
The "Change photo" button is only a preview.

## CV and Diploma certificate
1. Copy them to `assets/documents/` as `cv.pdf` and `diploma-certificate.pdf`.
2. In `js/documents.js` set `file: 'assets/documents/cv.pdf'` (and the same for the diploma).

**Everything you publish there is public.** Before publishing, remove or black out your date of birth,
registration or matric number, home address, signatures and any ID numbers.
Also do not commit private files to a public GitHub repository.

## Projects and screenshots
Put screenshots in `assets/images/projects/`, then edit the `PROJECTS` list in `js/projects.js`
(set `image`, `technologies`, `features`, `live`, `github`). Copy a block to add a project.
Skills are in the `SKILLS` list in the same file.

## Text
Biography, education and experience are written directly in `index.html`.

## Deploy
- **Netlify:** sign in, choose **Add new project > Deploy manually**, and drag the folder in.
- **Vercel:** push the folder to GitHub, then **Add New > Project**, import it, preset **Other**, **Deploy**.

## Custom domain
Buy a domain, add it under the project's **Domains** settings, then create the DNS records
the host shows you at your domain seller. HTTPS is set up automatically once DNS updates.

## Connecting a form service later
Services such as Formspree or EmailJS, or your own server function, can send mail without the
visitor's email app. In `js/script.js`, replace the `mailto:` line with a `fetch()` POST and show
"Message sent" only when the response is successful. Keep secret keys on the server, and add spam protection.

## Cloud storage later
Replace `documentStore` in `js/documents.js` with calls to a service such as Supabase Storage.
Uploads must require a real login, enforced by the server, not by this page.
