document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');

    // Create typing indicator element
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'typing-indicator';
    typingIndicator.innerHTML = '<span></span><span></span><span></span>';

    // Simple rule-based bot logic
    function getBotResponse(input) {
        const text = input.toLowerCase().trim();

        if (text === '') return "Please type something so I can help you.";

        // Array of rules: { patterns: RegExp[], response: String | Function }
        const rules = [
            {
                patterns: [/\b(hi|hello|hey|greetings|howdy|sup)\b/i],
                response: "Hello there! How can I assist you today?"
            },
            {
                patterns: [/\b(how are you|how are things|how's it going|how are ya)\b/i],
                response: "I'm just a few lines of code, but I'm doing great! How about you?"
            },
            {
                patterns: [/\b(name|who are you|what are you)\b/i],
                response: "I'm Nexus, a simple AI assistant built to help you with basic queries."
            },
            {
                patterns: [/\b(weather|temperature|forecast)\b/i],
                response: "I don't have access to live weather data right now, but I hope it's nice where you are!"
            },
            {
                patterns: [/\b(time|date|day)\b/i],
                response: () => {
                    const now = new Date();
                    return `Currently, it is ${now.toLocaleTimeString()} on ${now.toLocaleDateString()}.`;
                }
            },
            {
                patterns: [/\b(joke|funny|laugh|humor)\b/i],
                response: () => {
                    const jokes = [
                        "Why do programmers prefer dark mode? Because light attracts bugs!",
                        "There are 10 types of people in the world: those who understand binary, and those who don't.",
                        "How many programmers does it take to change a light bulb? None, that's a hardware problem."
                    ];
                    return jokes[Math.floor(Math.random() * jokes.length)];
                }
            },
            {
                patterns: [/\b(help|support|can you do)\b/i],
                response: "I can answer simple questions! Try saying 'hello', asking for a 'joke', or asking for the 'time'."
            },
            {
                patterns: [/\b(thanks|thank you|thx|appreciate it)\b/i],
                response: "You're welcome! Let me know if you need anything else."
            },
            {
                patterns: [/\b(bye|goodbye|see ya|cya|quit|exit)\b/i],
                response: "Goodbye! Have a great day ahead."
            },
            {
                patterns: [/\b(yes|yeah|yep|sure|okay|ok)\b/i],
                response: "Great! What else is on your mind?"
            },
            {
                patterns: [/\b(no|nope|nah)\b/i],
                response: "Alright, no problem. Let me know if you change your mind."
            },
            {
                patterns: [/\b(creator|who made you|developer)\b/i],
                response: "I was created by a brilliant developer to demonstrate simple conversation logic."
            }
        ];

        // Evaluate rules
        for (const rule of rules) {
            for (const pattern of rule.patterns) {
                if (pattern.test(text)) {
                    return typeof rule.response === 'function' ? rule.response() : rule.response;
                }
            }
        }

        // Default fallback response
        const fallbacks = [
            "I'm not quite sure I understand that. Try asking for a joke or the current time.",
            "Hmm, I haven't learned how to respond to that yet. Want to hear a joke instead?",
            "Could you rephrase that? I'm still getting the hang of human language."
        ];
        return fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }

    function addMessage(content, isBot) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isBot ? 'bot-message' : 'user-message'}`;

        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        messageContent.textContent = content;

        const timeSpan = document.createElement('span');
        timeSpan.className = 'message-time';
        const now = new Date();
        timeSpan.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        messageDiv.appendChild(messageContent);
        messageDiv.appendChild(timeSpan);
        
        // Insert before typing indicator if it's there
        if (chatBox.contains(typingIndicator)) {
            chatBox.insertBefore(messageDiv, typingIndicator);
        } else {
            chatBox.appendChild(messageDiv);
        }
        
        scrollToBottom();
    }

    function showTypingIndicator() {
        chatBox.appendChild(typingIndicator);
        typingIndicator.style.display = 'block';
        scrollToBottom();
    }

    function hideTypingIndicator() {
        typingIndicator.style.display = 'none';
        if (chatBox.contains(typingIndicator)) {
            chatBox.removeChild(typingIndicator);
        }
    }

    function scrollToBottom() {
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function handleUserInput() {
        const text = userInput.value;
        if (text.trim() === '') return;

        // Add user message
        addMessage(text, false);
        userInput.value = '';

        // Show bot typing
        showTypingIndicator();

        // Simulate network delay before bot responds
        setTimeout(() => {
            hideTypingIndicator();
            const response = getBotResponse(text);
            addMessage(response, true);
        }, 1000 + Math.random() * 1000); // 1-2 second delay
    }

    // Event Listeners
    sendBtn.addEventListener('click', handleUserInput);
    
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUserInput();
        }
    });

    // Initial focus
    userInput.focus();
});
