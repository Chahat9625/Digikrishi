// DigiKrishi JavaScript - Main application logic

// Global variables
let currentUser = null;
let chatMessages = [];
let currentLanguage = 'english';

// DOM loaded event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize application
function initializeApp() {
    // Check if user is logged in
    const userData = localStorage.getItem('digikrishi_user');
    if (userData) {
        currentUser = JSON.parse(userData);
    }
    
    // Initialize page-specific functionality
    const currentPage = getCurrentPage();
    switch(currentPage) {
        case 'dashboard':
            initializeDashboard();
            break;
        case 'ai-expert':
            initializeAIExpert();
            break;
        default:
            initializeLanding();
    }
}

// Get current page name
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().replace('.html', '');
    return page || 'index';
}

// Navigation functions
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('active');
    }
}

// Authentication functions
function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Simple validation (in real app, this would be server-side)
    if (email && password) {
        // Mock user data
        const userData = {
            email: email,
            name: 'Farmer User',
            id: generateId(),
            loginTime: new Date().toISOString()
        };
        
        // Store user data
        localStorage.setItem('digikrishi_user', JSON.stringify(userData));
        currentUser = userData;
        
        // Show success message
        showNotification('Login successful!', 'success');
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        showNotification('Please fill in all fields', 'error');
    }
}

function handleSignup(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    
    // Validate passwords match
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    // Validate password strength
    if (password.length < 8) {
        showNotification('Password must be at least 8 characters', 'error');
        return;
    }
    
    // Create user data object
    const userData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        age: formData.get('age'),
        dob: formData.get('dob'),
        city: formData.get('city'),
        state: formData.get('state'),
        farmSize: formData.get('farmSize'),
        crops: formData.get('crops'),
        experience: formData.get('experience'),
        language: formData.get('language'),
        id: generateId(),
        signupTime: new Date().toISOString()
    };
    
    // Store user data
    localStorage.setItem('digikrishi_user', JSON.stringify(userData));
    currentUser = userData;
    
    // Show success message
    showNotification('Account created successfully!', 'success');
    
    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1000);
}

function logout() {
    localStorage.removeItem('digikrishi_user');
    currentUser = null;
    showNotification('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Dashboard functions
function initializeDashboard() {
    // Check if user is logged in
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    // Update welcome message
    const welcomeSection = document.querySelector('.welcome-section h1');
    if (welcomeSection && currentUser.firstName) {
        welcomeSection.textContent = `Welcome back, ${currentUser.firstName}!`;
    }
    
    // Load dashboard data
    loadDashboardStats();
    loadRecentActivity();
}

function loadDashboardStats() {
    // Mock data - in real app, this would come from API
    const stats = {
        cropsMonitored: Math.floor(Math.random() * 30) + 15,
        temperature: Math.floor(Math.random() * 10) + 25,
        soilMoisture: Math.floor(Math.random() * 40) + 50,
        yieldIncrease: Math.floor(Math.random() * 20) + 5
    };
    
    // Update stat cards
    updateStatCard('.stat-card:nth-child(1) h3', stats.cropsMonitored);
    updateStatCard('.stat-card:nth-child(2) h3', `${stats.temperature}°C`);
    updateStatCard('.stat-card:nth-child(3) h3', `${stats.soilMoisture}%`);
    updateStatCard('.stat-card:nth-child(4) h3', `+${stats.yieldIncrease}%`);
}

function updateStatCard(selector, value) {
    const element = document.querySelector(selector);
    if (element) {
        element.textContent = value;
    }
}

function loadRecentActivity() {
    // Mock activity data
    const activities = [
        {
            type: 'soil',
            title: 'Soil Analysis Completed',
            description: `Field A - Nitrogen levels optimal, pH slightly acidic`,
            time: '2 hours ago'
        },
        {
            type: 'crop',
            title: 'Crop Health Check',
            description: 'Tomato plants - Minor pest activity detected',
            time: '1 day ago'
        },
        {
            type: 'ai',
            title: 'AI Consultation',
            description: 'Asked about irrigation timing for wheat crop',
            time: '2 days ago'
        }
    ];
    
    // This would typically update the activity list in the DOM
    console.log('Recent activities loaded:', activities);
}

// Scanner functions
function openScanner(type) {
    const modal = document.getElementById('scannerModal');
    const title = document.getElementById('scannerTitle');
    
    if (modal && title) {
        title.textContent = type === 'soil' ? 'Soil Scanner' : 'Crop Scanner';
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeScannerModal() {
    const modal = document.getElementById('scannerModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function startCamera() {
    // Mock camera functionality
    showNotification('Camera feature coming soon!', 'info');
}

function uploadImage() {
    const fileInput = document.getElementById('imageUpload');
    if (fileInput) {
        fileInput.click();
    }
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        // Mock image processing
        showNotification('Image uploaded successfully! Processing...', 'success');
        
        setTimeout(() => {
            const results = generateMockScanResults();
            showScanResults(results);
        }, 2000);
    }
}

function generateMockScanResults() {
    return {
        overall: 'Good',
        details: [
            'Nitrogen level: Optimal',
            'Phosphorus: Slightly low',
            'pH level: 6.8 (Good)',
            'Moisture: Adequate'
        ],
        recommendations: [
            'Add phosphorus-rich fertilizer',
            'Continue current irrigation schedule',
            'Monitor for pest activity'
        ]
    };
}

function showScanResults(results) {
    let resultsHTML = `
        <div class="scan-results">
            <h3>Scan Results: ${results.overall}</h3>
            <div class="results-section">
                <h4>Analysis Details:</h4>
                <ul>
                    ${results.details.map(detail => `<li>${detail}</li>`).join('')}
                </ul>
            </div>
            <div class="results-section">
                <h4>Recommendations:</h4>
                <ul>
                    ${results.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
    
    const modalBody = document.querySelector('.modal-body');
    if (modalBody) {
        modalBody.innerHTML = resultsHTML;
    }
}

function showWeather() {
    // Mock weather data
    const weatherData = {
        current: '28°C, Partly Cloudy',
        humidity: '65%',
        windSpeed: '12 km/h',
        forecast: [
            'Today: 28°C, Partly Cloudy',
            'Tomorrow: 30°C, Sunny',
            'Day 3: 26°C, Light Rain'
        ]
    };
    
    let weatherHTML = `
        <div class="weather-info">
            <h3>Current Weather</h3>
            <p><strong>Temperature:</strong> ${weatherData.current}</p>
            <p><strong>Humidity:</strong> ${weatherData.humidity}</p>
            <p><strong>Wind Speed:</strong> ${weatherData.windSpeed}</p>
            <h4>3-Day Forecast:</h4>
            <ul>
                ${weatherData.forecast.map(day => `<li>${day}</li>`).join('')}
            </ul>
        </div>
    `;
    
    showNotification('Weather information loaded', 'info');
    console.log('Weather data:', weatherData);
}

// AI Expert functions
function initializeAIExpert() {
    // Check if user is logged in
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    // Set user's preferred language
    if (currentUser.language) {
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.value = currentUser.language;
            currentLanguage = currentUser.language;
        }
    }
    
    // Load chat history
    loadChatHistory();
}

function loadChatHistory() {
    const savedMessages = localStorage.getItem('digikrishi_chat');
    if (savedMessages) {
        chatMessages = JSON.parse(savedMessages);
        displayChatMessages();
    }
}

function displayChatMessages() {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    // Clear existing messages except the welcome message
    const welcomeMessage = messagesContainer.querySelector('.bot-message');
    messagesContainer.innerHTML = '';
    if (welcomeMessage) {
        messagesContainer.appendChild(welcomeMessage);
    }
    
    // Display chat messages
    chatMessages.forEach(message => {
        addMessageToChat(message.text, message.isUser, message.timestamp);
    });
}

function sendMessage(event) {
    event.preventDefault();
    
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();
    
    if (message) {
        // Add user message
        addMessageToChat(message, true, new Date());
        
        // Store message
        chatMessages.push({
            text: message,
            isUser: true,
            timestamp: new Date().toISOString()
        });
        
        // Clear input
        messageInput.value = '';
        
        // Simulate AI response
        setTimeout(() => {
            const aiResponse = generateAIResponse(message);
            addMessageToChat(aiResponse, false, new Date());
            
            // Store AI response
            chatMessages.push({
                text: aiResponse,
                isUser: false,
                timestamp: new Date().toISOString()
            });
            
            // Save chat history
            localStorage.setItem('digikrishi_chat', JSON.stringify(chatMessages));
        }, 1000);
    }
}

function addMessageToChat(message, isUser, timestamp) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.innerHTML = isUser ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = `<p>${message}</p>`;
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = formatTime(timestamp);
    
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeDiv);
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function askQuestion(question) {
    const messageInput = document.getElementById('messageInput');
    if (messageInput) {
        messageInput.value = question;
        // Trigger send
        const event = new Event('submit');
        const form = document.querySelector('.chat-form');
        if (form) {
            form.dispatchEvent(event);
        }
    }
}

function generateAIResponse(userMessage) {
    // Mock AI responses based on keywords
    const message = userMessage.toLowerCase();
    
    if (message.includes('crop') || message.includes('plant')) {
        return getLocalizedResponse('crop_advice');
    } else if (message.includes('soil') || message.includes('fertilizer')) {
        return getLocalizedResponse('soil_advice');
    } else if (message.includes('water') || message.includes('irrigation')) {
        return getLocalizedResponse('irrigation_advice');
    } else if (message.includes('pest') || message.includes('disease')) {
        return getLocalizedResponse('pest_advice');
    } else if (message.includes('weather') || message.includes('season')) {
        return getLocalizedResponse('weather_advice');
    } else {
        return getLocalizedResponse('general_advice');
    }
}

function getLocalizedResponse(type) {
    const responses = {
        english: {
            crop_advice: "For healthy crop growth, ensure proper spacing, regular monitoring, and appropriate fertilization. Consider your local climate and soil conditions when selecting crop varieties.",
            soil_advice: "Good soil health is essential for farming success. Test your soil pH regularly, add organic matter like compost, and rotate crops to maintain soil fertility.",
            irrigation_advice: "Proper irrigation depends on crop type, soil condition, and weather. Water early morning or evening to reduce evaporation. Check soil moisture before watering.",
            pest_advice: "For pest management, use integrated pest management (IPM) practices. Monitor crops regularly, use beneficial insects, and apply treatments only when necessary.",
            weather_advice: "Weather planning is crucial for farming. Check forecasts regularly, plan planting and harvesting around weather patterns, and protect crops during extreme weather.",
            general_advice: "I'm here to help with all your farming questions! You can ask about crops, soil, irrigation, pests, weather, or any other farming topic."
        },
        hindi: {
            crop_advice: "स्वस्थ फसल विकास के लिए उचित दूरी, नियमित निगरानी और उपयुक्त उर्वरीकरण सुनिश्चित करें। फसल किस्मों का चयन करते समय अपनी स्थानीय जलवायु और मिट्टी की स्थिति पर विचार करें।",
            soil_advice: "मिट्टी का स्वास्थ्य खेती की सफलता के लिए आवश्यक है। अपनी मिट्टी का pH नियमित रूप से जांचें, कंपोस्ट जैसे जैविक पदार्थ जोड़ें, और मिट्टी की उर्वरता बनाए रखने के लिए फसल चक्र अपनाएं।",
            irrigation_advice: "उचित सिंचाई फसल के प्रकार, मिट्टी की स्थिति और मौसम पर निर्भर करती है। वाष्पीकरण कम करने के लिए सुबह जल्दी या शाम को पानी दें।",
            pest_advice: "कीट प्रबंधन के लिए एकीकृत कीट प्रबंधन (IPM) प्रथाओं का उपयोग करें। फसलों की नियमित निगरानी करें और आवश्यक होने पर ही उपचार लागू करें।",
            weather_advice: "मौसम नियोजन खेती के लिए महत्वपूर्ण है। मौसम पूर्वानुमान नियमित रूप से जांचें और मौसम के अनुसार रोपण और कटाई की योजना बनाएं।",
            general_advice: "मैं आपके सभी खेती के सवालों में मदद करने के लिए यहाँ हूँ! आप फसल, मिट्टी, सिंचाई, कीट, मौसम या किसी अन्य खेती विषय के बारे में पूछ सकते हैं।"
        }
    };
    
    const langResponses = responses[currentLanguage] || responses.english;
    return langResponses[type] || langResponses.general_advice;
}

function changeLanguage() {
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        currentLanguage = languageSelect.value;
        showNotification(`Language changed to ${languageSelect.options[languageSelect.selectedIndex].text}`, 'success');
    }
}

function attachImage() {
    const fileInput = document.getElementById('imageAttachment');
    if (fileInput) {
        fileInput.click();
    }
}

function handleImageAttachment(event) {
    const file = event.target.files[0];
    if (file) {
        showNotification('Image attached! You can now ask questions about it.', 'success');
        // In a real app, you would upload the image and include it in the chat
    }
}

// Landing page functions
function initializeLanding() {
    // Add smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Utility functions
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function formatTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) {
        return 'Just now';
    } else if (diffInMinutes < 60) {
        return `${diffInMinutes} min ago`;
    } else if (diffInMinutes < 1440) {
        return `${Math.floor(diffInMinutes / 60)} hr ago`;
    } else {
        return `${Math.floor(diffInMinutes / 1440)} day ago`;
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add notification styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                max-width: 400px;
                z-index: 10000;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                opacity: 0;
                transform: translateX(100%);
                transition: all 0.3s ease;
            }
            .notification.show {
                opacity: 1;
                transform: translateX(0);
            }
            .notification-success {
                background: #22c55e;
                color: white;
            }
            .notification-error {
                background: #ef4444;
                color: white;
            }
            .notification-info {
                background: #3b82f6;
                color: white;
            }
            .notification-content {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 12px 16px;
            }
            .notification-close {
                background: none;
                border: none;
                color: inherit;
                font-size: 18px;
                cursor: pointer;
                padding: 0;
                margin-left: 12px;
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.querySelector('.modal.active');
    if (modal && event.target === modal) {
        closeScannerModal();
    }
});

// Handle escape key for modals
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeScannerModal();
    }
});