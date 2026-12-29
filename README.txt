DEEKSHiTH VERSE WEBSITE — BEGINNER GUIDE
========================================

FILES
-----
index.html  = page structure
style.css   = colours, layout and responsive design
data.js     = ALL your videos, products, social links and downloads
app.js      = reads data.js and displays the content
images/     = logo, product photos and video thumbnails
files/      = PDFs and other downloadable documents

1) OPEN IN VS CODE
- Extract the ZIP.
- In VS Code choose File > Open Folder and select deekshith-verse-website.
- Install the free "Live Server" extension (optional but helpful).
- Right-click index.html > Open with Live Server.
- You can also double-click index.html to open it, but Live Server refreshes more reliably.

2) CHANGE YOUR CHANNEL LINKS
Open data.js. Replace:
https://www.youtube.com/@YOUR_CHANNEL
https://www.instagram.com/YOUR_USERNAME/
with your real public profile links. Replace each YOUR_VIDEO_ID and YOUR_REEL_ID with the real video/reel URL, or paste the complete URL.

3) ADD A VIDEO
In data.js, copy one object inside the videos array and paste it as a new item.
Change its id to a unique value (letters/numbers/hyphens), title, category, description,
youtubeUrl, instagramUrl and thumbnail.
Put its thumbnail image in images/ and use the exact relative path, e.g. images/my-video.jpg.
If you do not have a thumbnail, set thumbnail to "".
Remember commas between objects. The last object in the array has no comma after it.

4) ADD A PRODUCT
Copy one object inside products in data.js. Give it a unique id, name, description,
price, image, buyUrl and type. Put the product picture in images/.
For an affiliate product, use your valid affiliate URL. For something you sell, use
your own legitimate product/store/payment page URL. Do not use example.com in the live site.
To connect it to a video, add its product id to that video's productIds array.
Example: productIds: ["study-notebook", "phone-stand"]

5) ADD A PDF
Copy an item inside downloads in data.js. Put the PDF inside files/, then set:
file: "files/your-file-name.pdf"
Example:
{
  title: "My new notes",
  detail: "PDF • Chapter-wise notes",
  file: "files/my-new-notes.pdf",
  label: "PDF"
}
Keep the filename simple; avoid spaces if possible. Add the actual file to the files folder.
To offer your logo, put the image in images/ and use its path.

6) ADD PHOTOS
Copy your image into images/. Use JPG, PNG or WebP. Match spelling and capitalisation
exactly in data.js. For a square logo, use a square PNG. Keep images reasonably small
for faster mobile loading.

7) PUBLISH FREE — GITHUB PAGES
- Create/sign in to a GitHub account.
- Create a new PUBLIC repository, e.g. deekshith-verse-site.
- Upload the contents of this folder (index.html, style.css, data.js, app.js,
  README.txt, images folder and files folder). Upload folders with their contents.
- Open repository Settings > Pages.
- Under Build and deployment choose "Deploy from a branch".
- Select branch "main" and folder "/ (root)", then Save.
- Wait for GitHub Pages to publish. Your address will look like:
  https://YOUR-GITHUB-USERNAME.github.io/deekshith-verse-site/
- Keep the repository name unchanged to keep the same website address.
- Later, edit data.js or replace/add files in GitHub and commit the changes.
  The same URL updates after GitHub Pages finishes publishing.

IMPORTANT
---------
- No backend, paid hosting or build tools are required.
- Your site is public. Do not upload private documents, personal information,
  passwords, API keys or anything you do not want everyone to access.
- This starter uses placeholder links and placeholder image names. Replace them
  with your real links and add your own images/PDFs before publishing.
- Affiliate links should be clearly disclosed, and follow the affiliate programme's
  rules. This template displays the disclosure text from data.js.
- Product prices and availability can change; update them yourself.
- This template does not process payments. Your buy link must lead to a trusted
  store or payment page that you control/use.
