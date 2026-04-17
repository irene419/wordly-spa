const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");

const wordEl = document.getElementById("word");
const phoneticEl = document.getElementById("phonetic");
const definitionEl = document.getElementById("definition");
const exampleEl = document.getElementById("example");
const synonymsEl = document.getElementById("synonyms");
const audioEl = document.getElementById("audio");
const errorEl = document.getElementById("error");

// Event listener
form.addEventListener("submit", handleSearch);

// Async function
async function handleSearch(e) {
    e.preventDefault();

    const word = input.value.trim();

    if (word === "") {
        errorEl.textContent = "Please enter a word";
        return;
    }

    errorEl.textContent = "Searching...";

    try {
        const response = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + word);

        if (!response.ok) {
            throw new Error("Word not found");
        }

        const data = await response.json();
        const result = data[0];

        // Clear error
        errorEl.textContent = "";

        // Word
        wordEl.textContent = result.word;

        // Pronunciation
        if (result.phonetic) {
            phoneticEl.textContent = result.phonetic;
        } else {
            phoneticEl.textContent = "No pronunciation available";
        }

        const meaning = result.meanings[0];

        // Definition
        definitionEl.textContent =
            "Definition: " + meaning.definitions[0].definition;

        // Example
        if (meaning.definitions[0].example) {
            exampleEl.textContent =
                "Example: " + meaning.definitions[0].example;
        } else {
            exampleEl.textContent = "No example available";
        }

        // Synonyms
        if (meaning.definitions[0].synonyms.length > 0) {
            synonymsEl.textContent =
                "Synonyms: " + meaning.definitions[0].synonyms.join(", ");
        } else {
            synonymsEl.textContent = "No synonyms available";
        }

        // Audio handling
        let audioLink = "";

        for (let i = 0; i < result.phonetics.length; i++) {
            if (result.phonetics[i].audio !== "") {
                audioLink = result.phonetics[i].audio;
                break;
            }
        }

        if (audioLink === "") {
            audioEl.style.display = "none";
        } else {
            audioEl.style.display = "block";
            audioEl.src = audioLink;
        }

    } catch (error) {
        // Better error messages
        if (error.message === "Word not found") {
            errorEl.textContent = "Word not found";
        } else {
            errorEl.textContent = "Something went wrong. Try again.";
        }

        // Clear results
        wordEl.textContent = "";
        phoneticEl.textContent = "";
        definitionEl.textContent = "";
        exampleEl.textContent = "";
        synonymsEl.textContent = "";
        audioEl.src = "";
        audioEl.style.display = "none";
    }
}