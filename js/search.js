
/* =========================================================
   M-BARC - GLOBAL SEARCH
   search.js
   Searches across all website pages and JSON content
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("site-search");
    const resultsContainer = document.getElementById("search-results");
    const searchToggle = document.getElementById("search-toggle");

    if (!searchInput || !resultsContainer) {
        return;
    }

    if (searchToggle) {
        searchToggle.addEventListener("click", () => {
            const search = searchToggle.closest(".search");
            const isOpen = search.classList.toggle("search-open");

            searchToggle.setAttribute("aria-expanded", isOpen);

            if (isOpen) {
                searchInput.focus();
            } else {
                searchInput.value = "";
                resultsContainer.innerHTML = "";
                resultsContainer.classList.remove("is-visible");
            }
        });
    }

    let searchIndex = [];
    let indexLoaded = false;

    /* =====================================================
       NORMALIZE TEXT
       ===================================================== */

    function normalizeText(value = "") {
        return String(value)
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }


    /* =====================================================
       CREATE SEARCH ENTRY
       ===================================================== */

    function addEntry(title, description, keywords, url, category) {

        if (!title || !url) return;

        searchIndex.push({
            title: String(title),
            description: String(description || ""),
            keywords: String(keywords || ""),
            url: String(url),
            category: String(category || "Website")
        });
    }


    /* =====================================================
       LOAD ALL WEBSITE CONTENT
       ===================================================== */

    async function loadSearchIndex() {

        try {

            const [
                generalResponse,
                scienceResponse,
                technologyResponse,
                usecasesResponse,
                newsResponse,
                consortiumResponse
            ] = await Promise.all([

                fetch("data/search-index.json"),
                fetch("data/science.json"),
                fetch("data/technology.json"),
                fetch("data/usecases.json"),
                fetch("data/news.json"),
                fetch("data/consortium.json")

            ]);

            const responses = [
                generalResponse,
                scienceResponse,
                technologyResponse,
                usecasesResponse,
                newsResponse,
                consortiumResponse
            ];

            if (responses.some(response => !response.ok)) {
                throw new Error("One or more search data files could not be loaded.");
            }

            const [
                generalData,
                scienceData,
                technologyData,
                usecasesData,
                newsData,
                consortiumData
            ] = await Promise.all(
                responses.map(response => response.json())
            );


            /* GENERAL PAGES */

            generalData.pages.forEach(page => {

                addEntry(
                    page.title,
                    page.description,
                    page.keywords,
                    page.url,
                    "Page"
                );

            });


            /* SCIENCE */

            scienceData.sections.forEach((item, index) => {

                addEntry(
                    item.title,
                    item.summary,
                    `${item.type} ${item.date} ${item.link || ""}`,
                    `science.html#science-item-${index}`,
                    "Science"
                );

            });


            /* TECHNOLOGY */

            technologyData.sections.forEach(item => {

                addEntry(
                    item.title,
                    item.text,
                    `${item.type} ${item.date} ${(item.highlights || []).join(" ")}`,
                    `technology.html#technology-item-${item.number}`,
                    "Technology"
                );

            });


            /* USE CASES */

            usecasesData.useCases.forEach(item => {

                addEntry(
                    item.title,
                    item.description,
                    `${item.shortTitle || ""} ${item.summary || ""} ${item.number || ""}`,
                    `use_cases.html#${encodeURIComponent(item.id)}`,
                    "Use Cases"
                );

            });


            /* NEWS */

            newsData.news.forEach(item => {

                addEntry(
                    item.title,
                    item.summary,
                    `${item.type} ${item.date} ${(item.content || []).join(" ")}`,
                    `news_article.html?id=${encodeURIComponent(item.id)}`,
                    "News"
                );

            });


            /* CONSORTIUM */

            consortiumData.institutions.forEach(institution => {

                const participants = institution.participants || [];

                addEntry(
                    institution.name,
                    `${institution.country || ""} ${institution.role || ""}`,
                    `${institution.shortName || ""} ${participants.map(person =>
                        `${person.name} ${person.position} ${person.email}`
                    ).join(" ")}`,
                    `consortium.html#${encodeURIComponent(institution.id)}`,
                    "Consortium"
                );

            });

            indexLoaded = true;

            if (searchInput.value.trim()) {
                performSearch(searchInput.value);
            }

        } catch (error) {

            console.error("M-BARC search loading error:", error);

            resultsContainer.textContent =
                "Search is temporarily unavailable. Please try again later.";

        }

    }


    /* =====================================================
       CALCULATE SEARCH RELEVANCE
       ===================================================== */

    function calculateScore(entry, terms) {

        const title = normalizeText(entry.title);
        const description = normalizeText(entry.description);
        const keywords = normalizeText(entry.keywords);

        const completeText = `${title} ${description} ${keywords}`;

        let score = 0;

        terms.forEach(term => {

            if (title === term) {
                score += 12;
            } else if (title.includes(term)) {
                score += 7;
            }

            if (keywords.includes(term)) {
                score += 4;
            }

            if (description.includes(term)) {
                score += 2;
            }

            if (completeText.includes(term)) {
                score += 1;
            }

        });

        return score;

    }


    /* =====================================================
       CREATE RESULT ELEMENT
       ===================================================== */

    function createResult(entry) {

        const link = document.createElement("a");
        link.className = "search-result";
        link.href = entry.url;

        const category = document.createElement("span");
        category.className = "search-result-category";
        category.textContent = entry.category;

        const title = document.createElement("h3");
        title.className = "search-result-title";
        title.textContent = entry.title;

        const description = document.createElement("p");
        description.className = "search-result-description";
        description.textContent = entry.description;

        link.append(category, title, description);

        return link;

    }


    /* =====================================================
       PERFORM GLOBAL SEARCH
       ===================================================== */

    function performSearch(query) {

        resultsContainer.replaceChildren();

        const normalizedQuery = normalizeText(query);

        if (!normalizedQuery) {
            resultsContainer.hidden = true;
            return;
        }

        if (!indexLoaded) {
            resultsContainer.hidden = false;
            resultsContainer.textContent = "Loading search results...";
            return;
        }

        const terms = normalizedQuery.split(/\s+/).filter(Boolean);

        const results = searchIndex
            .map(entry => ({
                entry,
                score: calculateScore(entry, terms)
            }))
            .filter(result => {

                const searchableText = normalizeText(
                    `${result.entry.title} ${result.entry.description} ${result.entry.keywords}`
                );

                return terms.every(term => searchableText.includes(term));

            })
            .sort((a, b) => b.score - a.score)
            .slice(0, 20);

        resultsContainer.hidden = false;

        if (results.length === 0) {

            const message = document.createElement("p");
            message.className = "search-no-results";
            message.textContent = "No results found.";

            resultsContainer.appendChild(message);
            return;

        }

        const heading = document.createElement("p");
        heading.className = "search-results-heading";
        heading.textContent = `${results.length} result(s) found`;

        resultsContainer.appendChild(heading);

        results.forEach(result => {

            resultsContainer.appendChild(
                createResult(result.entry)
            );

        });

    }


    /* =====================================================
       SEARCH EVENTS
       ===================================================== */

    searchInput.addEventListener("input", () => {
        performSearch(searchInput.value);
    });

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            performSearch(searchInput.value);
        }

        if (event.key === "Escape") {
            searchInput.value = "";
            resultsContainer.replaceChildren();
            resultsContainer.hidden = true;
            searchInput.blur();
        }
    });


    /* =====================================================
       CLOSE RESULTS WHEN CLICKING OUTSIDE
       ===================================================== */

    document.addEventListener("click", event => {

        const clickedInput = searchInput.contains(event.target);
        const clickedResults = resultsContainer.contains(event.target);

        if (!clickedInput && !clickedResults) {
            resultsContainer.hidden = true;
        }

    });


    /* =====================================================
       INITIALIZE
       ===================================================== */

    resultsContainer.hidden = true;

    loadSearchIndex();

});
