Hire2Need – static HTML version (no build step, no Node needed)

Open index.html in a browser, or upload the whole folder to any web host.

Pages: index, find-jobs, employers, about, contact, privacy-policy, terms, 404,
and jobs/<job-id>.html (one per job).

Edit:
  css/styles.css  – all styling
  js/main.js      – animations, filters, forms (forms currently console.log; connect to your backend where marked)
  js/data.js      – jobs list used by the Find Jobs filters
Note: job details also live in each jobs/*.html file, so update both when changing a job.
For 404.html to work, set your host's "custom 404 page" to /404.html.
