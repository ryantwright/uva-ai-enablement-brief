# UVA AI Enablement Planning Brief

A static website for UVA and OpenAI collaborators. It contains the working requests to OpenAI, the UVA program by audience, January workshops, the Academy pathways, and research enablement.

## Preview

Run `python -m http.server 4175 --bind 127.0.0.1` from this directory and open `http://127.0.0.1:4175`. No build or package installation is required.

## Publish to GitHub Pages

Use this directory as the root of a standalone GitHub repository. In the repository's **Settings → Pages**, choose **Deploy from a branch**, then select the branch containing these files and the **/(root)** folder. All site assets use project-relative paths and work under a repository URL.

Keep the repository limited to the site and its source files. The existing private review app and supporting project documents are separate.

## Update the brief

Edit the copy and timing in `index.html`. A request's `data-category` controls its filter, and its ID is the direct link used in the audience and program sections. Styles live in `styles.css`. `brief.js` powers the request filters and opens Practitioner track details when linked directly.

Feedback goes to the email address in the header and footer.
