const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
// Ensure the property 'lang' is lowercase
recognition.lang = "en-US";

// Select the button element
const btn = document.querySelector("#btn");

// Define the speak function globally
function speak(text) {
    // CORRECTED: Constructor name is SpeechSynthesisUtterance (uppercase S, U)
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
}

// Start listening when the button is clicked
btn.addEventListener("click", () => {
    // Initial greeting moved here to be part of the user-initiated action
    speak("Hello, how can I help you?");
    
    // Start the speech recognition
    recognition.start();
});

// Set up the result listener for speech recognition
recognition.addEventListener('result', (e) => {
    // Get the most likely transcribed text.
    // The transcript is already converted to lowercase in the listener.
    const command = e.results[0][0].transcript.toLowerCase();
    
    // Process the command
    handleCommands(command);
});

// Optional: Set up the end listener to restart recognition for continuous listening
// If you want continuous listening, uncomment this block.
// recognition.addEventListener('end', () => {
//     recognition.start();
// });


// Define the handleCommands function globally
function handleCommands(command) {

    if (command.includes("open youtube")) {
        speak("Opening Youtube...");
        window.open("https://www.youtube.com", "_blank");
    } else if (command.includes("open facebook")) {
        speak("Opening facebook...");
        window.open("https://facebook.com", "_blank");
    } else if (command.includes("open instagram")) {
        speak("Opening instagram...");
        window.open("https://instagram.com", "_blank");
    } else if (command.includes("open whatsapp")) {
        speak("Opening whatsapp...");
        window.open("https://web.whatsapp.com", "_blank"); // Changed to web version
    } else if (command.includes("open google")) {
        speak("Opening google...");
        window.open("https://google.com", "_blank");
    } else {
        speak("search on google...")
        window.open(`https://google.com/search?q=${command}`,"_blank")
    }
}
speak("Hello, how can I help you");

setTimeout(()=>{
    btn.innerHTML = "Listening..."
    btn.style.backgroundColor = "red"
    recognition.start();
}, 2000);

recognition.onresult = (Event)=>{
    const command = Event.results[0][0].transcript.tolowerCase();
    handleCommands(command);
}
recognition.onend = ()=>{
    btn.innerHTML = " 🎤start listening..."
    btn.style.backgroundColor = "red"
}

    