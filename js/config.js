/* Dianitech site settings.
   When JavaScript runs, this file updates the matching spots in index.html.
   Paths in the page are relative so the site works under a GitHub Pages
   subpath such as /dianitech/. There is no custom domain.
   The founder photo is assets/founder.jpg. assets/founder-placeholder.svg
   is only used if that photo fails to load.
*/
window.DIANITECH_CONFIG = {
  // Every "Book a call" and "Book a research call" control uses this one URL.
  bookingUrl: "https://calendly.com/dianikaream/new-meeting",

  // Partnership section, contact section, and footer.
  contactEmail: "dianikaream@gmail.com",

  // Public address. No custom domain; GitHub Pages under dianikaream.
  domain: "https://dianikaream.github.io/Dianitech.github.io/",

  // Short public description. No performance claims or test results.
  mifConceptDescription: "The ignition concept is staged. Earlier stages are lower-cost development steps, for design, modeling, and tests. Stage 3 is the most feasible path toward ignition, and building that stage would require major capital investment, on the order of billions of dollars.",

  // Named only. The page does not describe what Fabricabio is.
  fabricabioUrl: "https://github.com/dianikaream/fabricabio",

  githubUrl: "https://github.com/dianikaream",
};
