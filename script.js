const headlines = document.querySelectorAll(".headline");
const revealBtn = document.getElementById("reveal-btn");
const result = document.getElementById("result");
const startBtn = document.getElementById("start-btn");
const fullStory = document.getElementById("full-story");
const reflection = document.getElementById("reflection");
const reflectionBtn = document.getElementById("reflection-btn");
const contextOptions = document.querySelectorAll(".context-option");
const contextRevealBtn = document.getElementById("context-reveal-btn");
const contextResult = document.getElementById("context-result");

let selectedHeadline = null;

const headlineInfo = {
    A: {
        title: "Headline A: Comparison framing",
        description: "This headline presents the city's development in relation to a wider global technology gap.",
        question: "What does this comparison make you notice? What might it leave out about the city's own achievements?"
    },

    B: {
        title: "Headline B: Deficit framing",
        description: "The phrase 'struggles to keep up' emphasizes difficulty and being behind.",
        question: "How does the word 'struggles' shape your impression before you know the full story?"
    },

    C: {
        title: "Headline C: Community framing",
        description: "This headline focuses on local innovators and the opportunities they are creating.",
        question: "How does focusing on the community change your impression? What might still be missing?"
    }
};

const contextInfo = {
    A: {
        title: "Funding and ownership",
        description: "Knowing who funded the project can reveal who has influence over its goals, decisions and future."
    },

    B: {
        title: "Local innovation",
        description: "Finding out who developed the technology helps us recognize the people and skills behind the project."
    },

    C: {
        title: "Community impact",
        description: "Understanding how young people benefit helps us see whether the project creates meaningful opportunities."
    },

    D: {
        title: "Challenges and obstacles",
        description: "Learning about the challenges gives us a more complete picture instead of showing only the successes."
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
        fullStory.style.display = "none";
        reflection.style.display = "none";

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
    fullStory.style.display = "block";
    reflection.style.display = "none";

    fullStory.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

startBtn.addEventListener("click", function() {

    document.getElementById("experiment").scrollIntoView({
        behavior: "smooth"
    });

});

reflectionBtn.addEventListener("click", function() {

    reflection.style.display = "block";

    reflection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

let selectedContext = null;

contextOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        contextOptions.forEach(function(item) {
            item.classList.remove("selected");
        });

        option.classList.add("selected");

        selectedContext = option.dataset.context;

        contextRevealBtn.disabled = false;

        contextResult.style.display = "none";

    });

});


contextRevealBtn.addEventListener("click", function() {

    if (selectedContext === null) {
        return;
    }

    const information = contextInfo[selectedContext];

    contextResult.innerHTML = `
        <h3>${information.title}</h3>
        <p>${information.description}</p>
    `;

    contextResult.style.display = "block";

});
