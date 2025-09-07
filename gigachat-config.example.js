// GigaChat API Configuration Template
// ВАЖНО: Не включайте реальные ключи в код!
// This is a template - replace with your actual values in a separate config file

const GIGACHAT_CONFIG = {
    // Замените на ваши реальные значения в отдельном файле
    CLIENT_ID: 'your-client-id-here',
    SCOPE: 'GIGACHAT_API_PERS',
    AUTHORIZATION_KEY: 'your-base64-encoded-key-here',
    
    // API endpoints
    AUTH_URL: 'https://ngw.devices.sberbank.ru:9443/api/v2/oauth',
    API_URL: 'https://gigachat.devices.sberbank.ru/api/v1/chat/completions',
    
    // Request settings
    MODEL: 'GigaChat',
    MAX_TOKENS: 2048,
    TEMPERATURE: 0.7
};

// Экспорт конфигурации
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GIGACHAT_CONFIG;
} else {
    window.GIGACHAT_CONFIG = GIGACHAT_CONFIG;
}