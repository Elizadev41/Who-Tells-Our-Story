const headlines = document.querySelectorAll(".headline");
const revealBtn = document.getElementById("reveal-btn");
const result = document.getElementById("result");
const startBtn = document.getElementById("start-btn");

let selectedHeadline = null;

const headlineInfo = {
     A: {
        title: "Headline A: Deficit framing",
        description: "This headline focuses on the idea of catching up with the rest of the world.",
        question: "Does this make you think more about what the city lacks than what it has achieved?"
    },

    B: {
        title: "Headline B: Neutral framing",
        description: "This headline focuses on the opening of the technology centre itself.",
        question: "What do you learn from this headline? What information is still missing?"
    },

    C: {
        title: "Headline C: Community framing",
        description: "This headline highlights the local innovators and the opportunities they are creating.",
        question: "How does focusing on the community change your impression of the story?"
    }
};

headlines.forEach(function(headline) {
    headline.addEventListener("click", function() {
        // REMOVE THE PREVIOUS SELECTION
        headlines.forEach(function(item) {
            item.classList.remove("selected");
        });

         // SELECT THE NEW HEADLINE
        headline.classList.add("selected");

        selectedHeadline = headline.dataset.choice;

        // ENABLE THE REVEAL BUTTON
        revealBtn.disabled = false;

        // CLEAR ANY PREVIOUS RESULT
        result.style.display = "none";

    });

});

revealBtn.addEventListener("click", function() {

    if (selectedHeadline === null) {
        return;
    }

    const information = headlineInfo[selectedHeadline];

    result.innerHTML = `
        <h3>${information.title}</h3>
        <p>${information.description}</p>
        <p><strong>Think about it:</strong> ${information.question}</p>
    `;

    result.style.display = "block";

    result.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

});

startBtn.addEventListener("click", function() {

    document.getElementById("experiment").scrollIntoView({
        behavior: "smooth"
    });

});
