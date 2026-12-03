fetch("data/usecases.json")
    .then(response => response.json())
    .then(data => {

        const details =
            document.getElementById("usecases-details");

        data.useCases.forEach((item, index) => {

            const reverseClass =
                index % 2 === 1
                    ? "reverse"
                    : "";

            details.innerHTML += `

                <section
                    id="${item.id}"
                    class="usecase-detail"
                >

                    <div class="usecase-layout ${reverseClass}">

                        <h2 class="usecase-title">
                            ${item.title}
                        </h2>

                        <img
                            src="${item.image}"
                            alt="${item.title}"
                            class="usecase-image"
                        >

                        <p class="usecase-text">
                            ${item.description}
                        </p>

                    </div>

                </section>

            `;

        });

        const hash = window.location.hash;

        if (hash) {

            const target = document.querySelector(hash);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        }

    });