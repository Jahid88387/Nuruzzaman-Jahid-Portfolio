# Nuruzzaman Jahid — Personal CV & Portfolio

A responsive, single-page personal CV and professional portfolio built with HTML5, CSS3, and vanilla JavaScript.

## Files
- `index.html` — page structure
- `style.css` — responsive dark navy and electric blue theme
- `script.js` — centralized `cvData` and page interactions
- `images.jpg` — profile image placeholder; replace with your own portrait
- `favicon.png` — site icon

## Add your profile photo
Replace `images.jpg` with your portrait photo. Keep the filename exactly `images.jpg`. A clear, front-facing image works best. The site applies softly rounded 15% corners, a light-grey border, slightly softened brightness/contrast, and a subtle blue glow automatically.

## Edit your CV information
Open `script.js` and edit the `cvData` object near the top. The page content is populated from this object.

Note: the skill bar widths are visual indicators based on the interview's qualitative descriptions, not formal test scores. Change the `width` values in `cvData.programming` if you want different visual levels.

## Run locally
Open `index.html` in a modern browser. No build tools or package installation are required. An internet connection is used only to load the Google Fonts.

## Download CV as PDF
Click **Download CV** and choose **Save as PDF** in the browser print dialog. The Download CV button opens a dedicated, conventional CV layout with your photo, contact details, family and personal information, education, skills, language abilities, and clickable-profile URLs printed as text. The website-only interest, hobby, and broad ambition sections are excluded from the downloadable CV. In the print dialog, choose A4 and enable background graphics to retain the navy-and-blue header styling.

## Publish with GitHub Pages
1. Create a GitHub repository named `personal-cv` (or another name you prefer).
2. Upload all six project files to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish your site. The published URL will appear in the Pages settings.

## Privacy note
This portfolio displays the contact and personal details entered during the interview. Before publishing publicly, review whether you want to show your phone number, date of birth, family details, religion, blood group, and full addresses. You can remove any of these from `script.js` or the HTML before deployment. The current public-facing layout intentionally does not display family details, date of birth, religion, blood group, or home addresses.


Recent visual refinements: the hero scroll cue has matching blue lines on both sides, the profile photo uses a neutral grey border, and the footer keeps the NJ brand at the left with a centered copyright notice.
