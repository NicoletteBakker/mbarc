# M-BARC Website -- Maintenance Guide

This guide explains how to update the content of the M-BARC website
without changing its HTML, CSS or JavaScript. Most updates can be made
by editing the JSON files in the `data/` folder.

## 1. Before you start

-   Make a backup or create a version-control commit before editing.
-   Use a plain-text or code editor (for example, Visual Studio Code).
-   Keep valid JSON syntax: use double quotes around property names and
    text values, separate items with commas, and do not leave a trailing
    comma after the final item in an object or array.
-   Preserve the existing property names. The JavaScript reads these
    names exactly.
-   Use image paths relative to the website root, as in the existing
    entries. Keep the correct letter case in filenames and folders.
-   After editing, open the relevant page and check the result in a
    browser. Also check the browser console if content is missing.

The order of entries in a JSON array determines the order in which the
corresponding content is displayed, unless otherwise noted below.

## 2. News

**Data file:** `data/news.json`\
**Pages:** `news.html` and `news_article.html`

The `news` array contains the news items. Each item uses these fields:

  ---------------------------------------------------------------------
  Field                              Purpose
  ---------------------------------- ----------------------------------
  `id`                               Unique identifier used in the
                                     article URL. Do not reuse an ID.

  `type`                             Category label displayed on the
                                     news card and article.

  `date`                             Publication date, currently
                                     written as `YYYY-MM-DD`.

  `title`                            News headline.

  `summary`                          Short text displayed on the news
                                     card.

  `image`                            Path to the image used on the card
                                     and article page.

  `content`                          Array of paragraphs displayed in
                                     the full article.
  ---------------------------------------------------------------------

### Add a news item

1.  Open `data/news.json`.
2.  Add a new object inside the `news` array, following the existing
    structure.
3.  Give it a unique `id`, for example `conference-002`.
4.  Add the category, date, title, summary and image path.
5.  Add the full article text as separate strings inside the `content`
    array. Each string becomes one paragraph.
6.  Save the file and check both the news listing and the article page.

The news listing is generated from `data/news.json`. Selecting a card
opens `news_article.html?id=THE_ID`. The article script finds the item
whose `id` matches the URL parameter and displays its `content`
paragraphs. If the ID cannot be found, the page displays "Article not
found".

Example structure:

``` json
{
  "id": "conference-002",
  "type": "CONFERENCE",
  "date": "2027-03-18",
  "title": "M-BARC at Example Conference",
  "summary": "A short description for the news listing.",
  "image": "assets/img/news/example.png",
  "content": [
    "First paragraph of the article.",
    "Second paragraph of the article."
  ]
}
```

The example is illustrative; replace the sample text, date and image
path with the actual content.

## 3. Consortium -- institutions and people

**Data file:** `data/consortium.json`\
**Page:** `consortium.html`

The file contains an `institutions` array. Each object represents one
partner institution and contains a `participants` array.

### Institution fields

  ---------------------------------------------------------------------
  Field                              Purpose
  ---------------------------------- ----------------------------------
  `id`                               Short, unique institution
                                     identifier.

  `name`                             Full institution name.

  `shortName`                        Abbreviation used where a short
                                     label is needed.

  `country`                          Institution's country.

  `role`                             Institution role, when applicable.
                                     This field is not present for
                                     every current partner.

  `logo`                             Path to the institution's logo.

  `participants`                     Array of people associated with
                                     the institution.

  `researchGroup`                    Website URL used for the
                                     institution/research-group link.
  ---------------------------------------------------------------------

The current data uses `researchGroup`; it does not need a separate
`website` field. Keep the JavaScript aligned with this field name if the
link is displayed as "Visit Research Group".

### Participant fields

  ---------------------------------------------------------------------
  Field                              Purpose
  ---------------------------------- ----------------------------------
  `name`                             Participant's name.

  `position`                         Job title or project role
                                     displayed on the participant card.

  `email`                            Email address used for the email
                                     link.

  `photo`                            Path to the participant
                                     photograph. Use an empty string
                                     (`""`) when no photograph is
                                     available.
  ---------------------------------------------------------------------

### Add or update an institution

1.  Open `data/consortium.json`.
2.  Add or edit an object inside `institutions`.
3.  Keep `id` unique.
4.  Set the institution name, abbreviation and country.
5.  Set `logo` to the correct image path.
6.  Add the institution's participants inside `participants`.
7.  Set `researchGroup` to the URL that should be opened from the
    institution's research-group link.
8.  Save and check the Consortium page.

### Add or update a participant

Edit the relevant institution's `participants` array. Add an object with
`name`, `position`, `email` and `photo`. If there is no photo, leave
`photo` as an empty string. Check that the email address is correct
because it is used to create the email link.

### Consortium image locations

The current JSON uses paths such as:

-   Institution logos: `assets/logo/...`
-   Participant photographs: `assets/img/consortium/...`

Put new files in the appropriate folder and use the exact filename and
extension in the JSON. Do not assume that `.png`, `.jpg` and `.jpeg` are
interchangeable. Check that every referenced file exists.

## 4. Science

**Data file:** `data/science.json`\
**Page:** `science.html`

The `sections` array contains the Science cards. Each item uses these
fields:

  ---------------------------------------------------------------------
  Field                              Purpose
  ---------------------------------- ----------------------------------
  `type`                             Category used by the page's filter
                                     buttons.

  `date`                             Date associated with the item.

  `title`                            Item title.

  `image`                            Image path.

  `summary`                          Short description displayed on the
                                     card.

  `link`                             Present in some current entries,
                                     but it is not used by the current
                                     Science rendering script.
  ---------------------------------------------------------------------

The page displays the `type`, `title`, `summary`, `date` and `image`
fields. The filter buttons show all items or only items whose `type`
matches the selected filter.

### Add a Science item

1.  Open `data/science.json`.
2.  Add a new object inside `sections`.
3.  Provide `type`, `date`, `title`, `image` and `summary`.
4.  Save the file and check the Science page.
5.  If you introduce a new `type`, make sure a matching filter button
    exists in the page HTML. The filter compares the button's
    `data-filter` value with the JSON `type`.

**Important:** Although some existing Science entries contain a `link`
property, the current JavaScript does not use it. Adding or changing
`link` alone will not make a Science card clickable.

## 5. Technology

**Data file:** `data/technology.json`\
**Page:** `technology.html`

The `sections` array contains the Technology sections. Each item uses
these fields:

  ---------------------------------------------------------------------
  Field                              Purpose
  ---------------------------------- ----------------------------------
  `number`                           Section number. It is displayed
                                     with the title and determines the
                                     alternating layout.

  `type`                             Category used by the Technology
                                     filters.

  `date`                             Date or year displayed in the
                                     section.

  `title`                            Section heading.

  `image`                            Image path.

  `text`                             Main explanatory paragraph.

  `highlights`                       Array of bullet points.

  `link`                             Optional URL. When non-empty, the
                                     whole section is wrapped in an
                                     external link.
  ---------------------------------------------------------------------

### Add a Technology section

1.  Open `data/technology.json`.
2.  Add a new object inside `sections`.
3.  Set a unique `number` and provide `type`, `date`, `title`, `image`
    and `text`.
4.  Add the key points as strings inside the `highlights` array.
5.  Set `link` to a URL if the section should link to an external page.
    Use an empty string (`""`) if it should not link.
6.  Save and check the Technology page, including its filters and link
    behaviour.

The layout alternates according to the section number: even-numbered
sections receive the `reverse` layout; odd-numbered sections use the
standard layout.

The filters compare each section's `type` with the selected filter
button's `data-filter` value. If you add a new category, make sure a
matching filter button exists in the page HTML.

## 6. Images and file paths

Keep images in the folder that corresponds to the website section where
they are used. The current folder structure is:

``` text
assets/
├── img/
│   ├── consortium/
│   ├── index/
│   ├── news/
│   ├── science/
│   ├── technology/
│   └── UseCases/
└── logo/
```

### Where to save images

-   **Homepage images:** `assets/img/index/`
-   **Consortium participant photographs:** `assets/img/consortium/`
-   **News images:** `assets/img/news/`
-   **Science images:** `assets/img/science/`
-   **Technology images:** `assets/img/technology/`
-   **Use Cases images:** `assets/img/UseCases/`
-   **Website and institution logos:** `assets/logo/`

### How to reference an image

When adding or changing an image:

1.  Copy the file into the appropriate folder above.
2.  Enter its path in the relevant JSON, HTML or CSS file, using forward
    slashes (`/`) and a path relative to the website root.
3.  Match the filename, folder name and extension exactly, including
    uppercase and lowercase letters.
4.  If you move or rename an image, update every reference to its old
    path in the relevant JSON, HTML or CSS files.

For example, a homepage image might be referenced as
`assets/img/index/example.png`, a news image as
`assets/img/news/example.png`, and an institution logo as
`assets/logo/example-logo.png`.

**Important:** CSS files are inside the `css/` folder, so their relative
image paths may need to start with `../assets/`. For example, from a CSS
file use `../assets/img/index/example.png` to refer to an image in the
homepage folder. In HTML and JSON files, use the website-root path
`assets/img/index/example.png`.

Do not assume that `.png`, `.jpg` and `.jpeg` are interchangeable. Check
that every referenced file exists. If an image does not appear, first
check the path and filename, then check the browser console and Network
panel for a missing-file (404) error.

## 7. After every update -- checklist

-   [ ] The JSON file is valid and can be loaded.
-   [ ] All required fields are present and property names are
    unchanged.
-   [ ] Image paths point to existing files.
-   [ ] New IDs (News and Consortium) or section numbers (Technology) do
    not conflict with existing ones.
-   [ ] Any new filter category has a matching filter button in the page
    HTML.
-   [ ] News cards open the correct article.
-   [ ] The full article displays all paragraphs in the correct order.
-   [ ] Consortium email and research-group links are correct.
-   [ ] Technology external links work as expected.
-   [ ] The page has been checked at desktop and mobile widths.

## 8. When should the code be changed?

For routine content updates, edit the JSON files only. The HTML, CSS and
JavaScript generally do not need to be changed when adding a news item,
institution, participant, Science card or Technology section that
follows the existing structure.

Code changes may be needed when you want to change the page layout, add
a new kind of field, change how links work, introduce a new filter
button, or alter how content is displayed.

If content does not appear, check the browser console for JavaScript or
JSON errors and check the Network panel for missing JSON or image files
before changing the code.
