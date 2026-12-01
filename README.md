# Om Bhutkar — Portfolio

Static portfolio site (no build step). Open `index.html` in a browser, or deploy the folder as-is (GitHub Pages, `CNAME` → ombhutkar.tech).

## Folder structure

```
index.html                  Page layout (section titles, navbar, contact form)
assets/
  css/
    variables.css           Colours, fonts, spacing — dark & light themes
    base.css                Reset, buttons, tags, cards, background, animations
    layout.css              Navbar, mobile menu, hero, footer
    sections.css            About, expertise, projects, experience, research, education, contact
  js/
    data/                   ← YOUR CONTENT LIVES HERE
      profile.js            Name, bio, roles, photo, resume, socials, about, stats
      expertise.js          Expertise page cards (text + tech stack)
      projects.js           Projects + filter categories
      experience.js         Work experience timeline
      publications.js       IEEE papers
      education.js          Education, certifications, awards
    render.js               Builds the sections from the data (no need to edit)
    main.js                 Animations & interactions (no need to edit)
  images/projects/          (optional) put project screenshots here
```

## Add a new project

1. Open `assets/js/data/projects.js`.
2. Copy an existing `{ ... },` block and paste it at the **top** of `PORTFOLIO.projects`.
3. Change `id` (unique, no spaces), `title`, `summary`, `description`, `highlights`, `category`, `tech`, `emoji`, `period`, `links`.
4. Optional screenshot: save it as `assets/images/projects/my-project.png` and add `image: "assets/images/projects/my-project.png"`.

Filter buttons, counts, the "Projects built" stat and the pop-up update automatically.
New filter category? Add `{ id: "cv", label: "Computer Vision" }` to `PORTFOLIO.projectCategories` and use `"cv"` in a project's `category`.

## Other common edits

| Change | File |
| --- | --- |
| Bio, typed roles, photo, resume link, social links | `data/profile.js` |
| New job / internship | `data/experience.js` (copy a block, put it first) |
| New paper | `data/publications.js` |
| New certificate or award | `data/education.js` |
| Expertise cards / tech stack pills | `data/expertise.js` |
| Section titles, menu items | `index.html` |
| Accent colours / fonts | `css/variables.css` |
