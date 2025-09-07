// GigaChat API Configuration
// Конфигурация для интеграции с GigaChat API

const GIGACHAT_CONFIG = {
    // Реальные значения для API доступа
    CLIENT_ID: 'c8fa5480-42ac-4442-a714-108a6cca118d',
    SCOPE: 'GIGACHAT_API_PERS',
    AUTHORIZATION_KEY: 'YzhmYTU0ODAtNDJhYy00NDQyLWE3MTQtMTA4YTZjY2ExMThkOjc0NzZhZTQzLWJkMjctNDc4ZC1hYTg5LWU0ZDYxODQ0ZDQ5Nw==',
    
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