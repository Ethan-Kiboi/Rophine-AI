class RophineAI {
    constructor() {
        this.apiKey = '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';
        this.baseUrl = 'https://api.groq.com/openai/v1';
        this.model = 'llama-3.3-70b-versatile';
        this.temperature = 0.7;
        this.maxTokens = 3200;
        this.conversationHistory = [];
        this.init();
    }

    init() {
        this.loadSettings();
        this.setupEventListeners();
        this.loadConversationHistory();
    }

    setupEventListeners() {
        const sendBtn = document.getElementById('sendBtn');
        const messageInput = document.getElementById('messageInput');
        const clearChat = document.getElementById('clearChat');
        const settingsBtn = document.getElementById('settingsBtn');
        const settingsModal = document.getElementById('settingsModal');
        const closeSettings = document.getElementById('closeSettings');
        const cancelSettings = document.getElementById('cancelSettings');
        const saveSettings = document.getElementById('saveSettings');
        const apiKeyInput = document.getElementById('apiKeyInput');
        const modelSelect = document.getElementById('modelSelect');
        const temperatureSlider = document.getElementById('temperatureSlider');
        const temperatureValue = document.getElementById('temperatureValue');
        const charCount = document.getElementById('charCount');

        // Send message
        sendBtn.addEventListener('click', () => this.sendMessage());
        messageInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Character counter
        messageInput.addEventListener('input', () => {
            const length = messageInput.value.length;
            charCount.textContent = `${length} / 3200`;
            if (length > 3200) {
                charCount.classList.add('text-red-500');
                sendBtn.disabled = true;
            } else {
                charCount.classList.remove('text-red-500');
                sendBtn.disabled = false;
            }
        });

        // Clear chat
        clearChat.addEventListener('click', () => this.clearChat());

        // Settings modal
        settingsBtn.addEventListener('click', () => {
            settingsModal.classList.remove('hidden');
            apiKeyInput.value = this.apiKey;
            modelSelect.value = this.model;
            temperatureSlider.value = this.temperature;
            temperatureValue.textContent = this.temperature;
        });

        closeSettings.addEventListener('click', () => {
            settingsModal.classList.add('hidden');
        });

        cancelSettings.addEventListener('click', () => {
            settingsModal.classList.add('hidden');
        });

        saveSettings.addEventListener('click', () => {
            this.apiKey = apiKeyInput.value;
            this.model = modelSelect.value;
            this.temperature = parseFloat(temperatureSlider.value);
            this.saveSettings();
            this.updateModelOptions();
            settingsModal.classList.add('hidden');
        });

        // Temperature slider
        temperatureSlider.addEventListener('input', () => {
            temperatureValue.textContent = temperatureSlider.value;
        });

        // Close modal on outside click
        settingsModal.addEventListener('click', (e) => {
            if (e.target === settingsModal) {
                settingsModal.classList.add('hidden');
            }
        });
    }

    updateModelOptions() {
        const modelSelect = document.getElementById('modelSelect');
        modelSelect.innerHTML = `
            <option value="llama-3.3-70b-versatile">Llama 3.3 70B</option>
            <option value="llama-3.1-8b-instant">Llama 3.1 8B</option>
            <option value="mixtral-8x7b-32768">Mixtral 8x7B</option>
            <option value="gemma2-9b-it">Gemma 2 9B</option>
        `;
        modelSelect.value = this.model;
    }

    async sendMessage() {
        const messageInput = document.getElementById('messageInput');
        const message = messageInput.value.trim();
        
        if (!message) return;

        // Add user message to chat
        this.addMessage(message, 'user');
        messageInput.value = '';
        document.getElementById('charCount').textContent = '0 / 4000';

        // Show typing indicator
        this.showTypingIndicator();

        try {
            const response = await this.callDeepSeekAPI(message);
            this.hideTypingIndicator();
            this.addMessage(response, 'assistant');
        } catch (error) {
            this.hideTypingIndicator();
            this.addMessage(`Error: ${error.message}`, 'error');
        }
    }

    async callDeepSeekAPI(message) {
        const messages = [
            ...this.conversationHistory.slice(-10), // Keep last 10 messages for context
            { role: 'user', content: message }
        ];

        const response = await fetch(`${this.baseUrl}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: this.model,
                messages: messages,
                temperature: this.temperature,
                max_tokens: this.maxTokens,
                stream: false
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const assistantMessage = data.choices[0].message.content;

        // Update conversation history
        this.conversationHistory.push(
            { role: 'user', content: message },
            { role: 'assistant', content: assistantMessage }
        );

        this.saveConversationHistory();
        return assistantMessage;
    }

    parseMarkdown(text) {
        // Convert *text* to italic
        text = text.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
        // Convert **text** to bold (handle double asterisks first)
        text = text.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
        return text;
    }

    addMessage(content, type) {
        const chatMessages = document.getElementById('chatMessages');
        
        // Remove welcome message if it exists
        const welcomeMessage = chatMessages.querySelector('.text-center');
        if (welcomeMessage) {
            welcomeMessage.remove();
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = `flex ${type === 'user' ? 'justify-end' : 'justify-start'} message-fade-in`;

        const messageContent = document.createElement('div');
        messageContent.className = `max-w-xs lg:max-w-2xl px-4 py-3 rounded-lg ${
            type === 'user' 
                ? 'bg-pink-600 text-white' 
                : type === 'error'
                ? 'bg-red-900/50 text-red-200 border border-red-500/30'
                : 'bg-gray-700 text-gray-100'
        }`;

        const messageHeader = document.createElement('div');
        messageHeader.className = 'flex items-center space-x-2 mb-2';
        
        const icon = document.createElement('i');
        icon.className = `fas ${type === 'user' ? 'fa-user' : type === 'error' ? 'fa-exclamation-triangle' : 'fa-robot'}`;
        
        const label = document.createElement('span');
        label.className = 'font-semibold text-sm';
        label.textContent = type === 'user' ? 'You' : type === 'error' ? 'Error' : 'Rophine AI';
        
        messageHeader.appendChild(icon);
        messageHeader.appendChild(label);

        const messageText = document.createElement('div');
        messageText.className = 'message-content';
        
        if (type === 'assistant') {
            messageText.innerHTML = this.parseMarkdown(content);
        } else {
            messageText.textContent = content;
        }

        const messageTime = document.createElement('div');
        messageTime.className = 'text-xs mt-2 opacity-70';
        messageTime.textContent = new Date().toLocaleTimeString();

        messageContent.appendChild(messageHeader);
        messageContent.appendChild(messageText);
        messageContent.appendChild(messageTime);
        messageDiv.appendChild(messageContent);
        chatMessages.appendChild(messageDiv);

        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    showTypingIndicator() {
        const chatMessages = document.getElementById('chatMessages');
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typingIndicator';
        typingDiv.className = 'flex justify-start message-fade-in';

        const typingContent = document.createElement('div');
        typingContent.className = 'bg-gray-700 text-gray-300 px-4 py-3 rounded-lg';

        const typingText = document.createElement('div');
        typingText.className = 'typing-indicator';
        typingText.innerHTML = `
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        `;

        typingContent.appendChild(typingText);
        typingDiv.appendChild(typingContent);
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    clearChat() {
        if (confirm('Are you sure you want to clear the chat history?')) {
            document.getElementById('chatMessages').innerHTML = `
                <div class="text-center text-gray-400 py-8">
                    <i class="fas fa-comments text-6xl mb-4 text-gray-600"></i>
                    <p class="text-lg">Start a conversation with Rophine AI</p>
                    <p class="text-sm mt-2">Ask anything and get intelligent responses</p>
                </div>
            `;
            this.conversationHistory = [];
            this.saveConversationHistory();
        }
    }

    saveSettings() {
        localStorage.setItem('rophine_settings', JSON.stringify({
            apiKey: this.apiKey,
            model: this.model,
            temperature: this.temperature
        }));
    }

    loadSettings() {
        const settings = localStorage.getItem('rophine_settings');
        if (settings) {
            const parsed = JSON.parse(settings);
            this.apiKey = parsed.apiKey || this.apiKey;
            this.model = parsed.model || this.model;
            this.temperature = parsed.temperature || this.temperature;
        }
    }

    saveConversationHistory() {
        localStorage.setItem('rophine_history', JSON.stringify(this.conversationHistory));
    }

    loadConversationHistory() {
        const history = localStorage.getItem('rophine_history');
        if (history) {
            this.conversationHistory = JSON.parse(history);
            // Restore last few messages to display
            const recentMessages = this.conversationHistory.slice(-6);
            recentMessages.forEach(msg => {
                this.addMessage(msg.content, msg.role);
            });
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new RophineAI();
});
