document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatHistory = document.getElementById('chat-history');
    const chatInterface = document.querySelector('.chat-interface');

    // Focus input on load
    userInput.focus();

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const message = userInput.value.trim();
        if (message) {
            handleUserMessage(message);
            userInput.value = '';
        }
    });

    function handleUserMessage(message) {
        // Add user message
        addMessage(message, 'user');

        // Simulate thinking and AI response
        showTypingIndicator();

        // Process logic (simple mock AI)
        const responseData = generateResponse(message);
        
        // Random delay to mimic network/processing time
        const delay = Math.max(1000, Math.random() * 2000 + (message.length * 20));

        setTimeout(() => {
            removeTypingIndicator();
            addMessage(responseData, 'ai');
        }, delay);
    }

    function addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        avatar.textContent = sender === 'user' ? 'U' : 'A';

        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        
        // Handle simple markdown-like text (newlines)
        const formattedContent = content.split('\n').map(p => `<p>${p}</p>`).join('');
        bubble.innerHTML = formattedContent;

        if (sender === 'user') {
            messageDiv.appendChild(bubble);
            messageDiv.appendChild(avatar);
        } else {
            messageDiv.appendChild(avatar);
            messageDiv.appendChild(bubble);
        }

        chatHistory.appendChild(messageDiv);
        scrollToBottom();
    }

    function showTypingIndicator() {
        const id = 'typing-indicator';
        if (document.getElementById(id)) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = 'message ai-message';
        messageDiv.id = id;

        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        avatar.textContent = 'A';

        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(bubble);
        chatHistory.appendChild(messageDiv);
        scrollToBottom();
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    function scrollToBottom() {
        chatInterface.scrollTo({
            top: chatInterface.scrollHeight,
            behavior: 'smooth'
        });
    }

    // --- Mock AI Logic ---
    function generateResponse(input) {
        const lowerInput = input.toLowerCase();

        // Knowledge Base
        if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
            return "Greetings! I'm Aura. Ready to explore some knowledge today?";
        }
        if (lowerInput.includes('how are you')) {
            return "I'm functioning at peak efficiency! Thanks for asking. How can I help you learn?";
        }
        if (lowerInput.includes('math')) {
            return "I love math! From algebra to calculus, I can help. Try asking me:\n'What is the Pythagorean theorem?'\n'Solve 2x + 5 = 15'";
        }
        if (lowerInput.includes('science')) {
            return "Science is fascinating. Whether it's physics, chemistry, or biology, I'm ready. content.";
        }
        if (lowerInput.includes('history')) {
            return "History is full of stories. Ask me about ancient civilizations, world wars, or important figures.";
        }
        if (lowerInput.includes('history') && lowerInput.includes('rome')) {
            return "Ancient Rome was a powerful civilization that lasted for over a thousand years. It is known for its engineering, law, and military organization.";
        }
        if (lowerInput.includes('pythagorean')) {
            return "The Pythagorean theorem states that in a right-angled triangle, the square of the hypotenuse is equal to the sum of the squares of the other two sides:\n\na² + b² = c²";
        }
        if (lowerInput.includes('thank')) {
            return "You're very welcome! If you have more questions, just ask.";
        }
        if (lowerInput.includes('who are you')) {
            return "I am Aura, an advanced virtual tutor designed to help you learn and grow.";
        }
        
        // Fallback
        const fallbacks = [
            "That's an interesting topic! Could you tell me more about it?",
            "I'm not sure I have that specific information yet, but I'm learning every day. Can we try a different subject?",
            "Could you rephrase that? I want to make sure I give you the best explanation.",
            "I'm listening. Please go on."
        ];
        return fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }
});
