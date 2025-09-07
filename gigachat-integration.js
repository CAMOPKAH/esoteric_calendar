// GigaChat API Integration Module
// Модуль интеграции с GigaChat API для получения детальных эзотерических интерпретаций

class GigaChatIntegration {
    constructor(config) {
        this.config = config || window.GIGACHAT_CONFIG;
        this.accessToken = null;
        this.tokenExpiry = null;
    }

    // Получение токена доступа
    async getAccessToken() {
        if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
            return this.accessToken;
        }

        try {
            const response = await fetch(this.config.AUTH_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'Authorization': `Basic ${this.config.AUTHORIZATION_KEY}`,
                    'RqUID': this.generateRqUID()
                },
                body: `scope=${this.config.SCOPE}`
            });

            if (!response.ok) {
                throw new Error(`Ошибка авторизации: ${response.status}`);
            }

            const data = await response.json();
            this.accessToken = data.access_token;
            this.tokenExpiry = Date.now() + (data.expires_in * 1000) - 60000; // Запас 1 минута

            return this.accessToken;
        } catch (error) {
            console.error('Ошибка получения токена:', error);
            throw new Error('Не удалось получить токен доступа к GigaChat API');
        }
    }

    // Генерация уникального идентификатора запроса
    generateRqUID() {
        return 'xxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    // Формирование промпта для детальной эзотерической интерпретации
    createEsotericPrompt(calculationResults) {
        const { vectors, rawValues, birthDate } = calculationResults;
        
        const prompt = `
Как эксперт по эзотерическим системам, проанализируй следующий профиль личности и дай детальную интерпретацию:

ДАТА РОЖДЕНИЯ: ${birthDate.day}.${birthDate.month}.${birthDate.year}

РАСЧЕТНЫЕ ЗНАЧЕНИЯ:
• Квадрат Пифагора (Число жизненного пути): ${rawValues.pythagorean}
• Магический Квадрат (Энергетический код): ${rawValues.magicSquare}
• Матрица/Карма (Кармическая нагрузка): ${rawValues.matrixKarma}
• Луна/Солнце (Небесное влияние): ${rawValues.moonSun}
• Акаши/Душа (Число души): ${rawValues.akashiSoul}

ВЕКТОРНАЯ АКТИВНОСТЬ:
${vectors.map(v => `• ${v.name}: ${v.value} (сила влияния: ${(v.length * 100).toFixed(1)}%)`).join('\n')}

ЗАДАЧА: Создай всестороннюю эзотерическую интерпретацию, включающую:

1. ГЛУБИННЫЙ АНАЛИЗ ДУШИ
   - Кармические уроки и предназначение
   - Духовные дары и таланты
   - Эволюционные задачи души

2. ЖИЗНЕННЫЕ ЦИКЛЫ И ТРАНСФОРМАЦИИ
   - Ключевые возрастные периоды силы
   - Моменты духовных инициаций
   - Периоды испытаний и роста

3. ОТНОШЕНИЯ И СОВМЕСТИМОСТЬ
   - Типы людей для духовного роста
   - Кармические связи и уроки в отношениях
   - Семейные и партнерские задачи

4. ПРОФЕССИЯ И ТВОРЧЕСТВО
   - Профессиональное призвание
   - Сферы максимальной самореализации
   - Творческие способности и их развитие

5. ЗДОРОВЬЕ И ЭНЕРГЕТИКА
   - Энергетические особенности
   - Уязвимые зоны и способы защиты
   - Рекомендации по поддержанию баланса

6. ДУХОВНЫЙ ПУТЬ
   - Подходящие духовные практики
   - Направления развития интуиции
   - Связь с космическими энергиями

7. КОНКРЕТНЫЕ РЕКОМЕНДАЦИИ
   - Практические шаги для текущего периода
   - Что развивать и от чего отходить
   - Временные рекомендации и благоприятные периоды

Ответ должен быть глубоким, практичным и написанным доступным языком на русском языке.
`;

        return prompt.trim();
    }

    // Отправка запроса к GigaChat API
    async getEnhancedInterpretation(calculationResults) {
        try {
            const token = await this.getAccessToken();
            const prompt = this.createEsotericPrompt(calculationResults);

            const response = await fetch(this.config.API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'X-Request-ID': this.generateRqUID()
                },
                body: JSON.stringify({
                    model: this.config.MODEL,
                    messages: [
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    max_tokens: this.config.MAX_TOKENS,
                    temperature: this.config.TEMPERATURE
                })
            });

            if (!response.ok) {
                throw new Error(`Ошибка API: ${response.status}`);
            }

            const data = await response.json();
            return data.choices[0].message.content;

        } catch (error) {
            console.error('Ошибка получения интерпретации от GigaChat:', error);
            throw new Error('Не удалось получить расширенную интерпретацию');
        }
    }

    // Обработка и форматирование ответа от GigaChat
    formatGigaChatResponse(response) {
        // Разбиваем ответ на секции для лучшего отображения
        const sections = response.split(/\d+\.\s+[А-ЯЁІЇЄ\s]+/g).filter(section => section.trim());
        
        let formattedResponse = '<div class="gigachat-interpretation">';
        formattedResponse += '<h3 style="color: #40E0D0; text-align: center; margin-bottom: 20px;">🔮 Детальная Интерпретация от GigaChat</h3>';
        
        sections.forEach((section, index) => {
            if (section.trim()) {
                formattedResponse += `
                <div class="interpretation-section" style="
                    background: rgba(64, 224, 208, 0.1);
                    border-left: 4px solid #40E0D0;
                    padding: 15px;
                    margin: 15px 0;
                    border-radius: 8px;
                    line-height: 1.6;
                ">
                    ${section.trim().replace(/\n/g, '<br>')}
                </div>`;
            }
        });
        
        formattedResponse += '</div>';
        return formattedResponse;
    }
}

// Локальная расширенная интерпретация (альтернатива GigaChat API)
function generateAdvancedLocalInterpretation(calculationResults) {
    const { vectors, rawValues, birthDate } = calculationResults;
    const [pythagorean, magic, karma, moonSun, akashi] = vectors;
    
    // Определяем доминирующие векторы
    const sortedVectors = [...vectors].sort((a, b) => b.length - a.length);
    const dominant = sortedVectors[0];
    const secondary = sortedVectors[1];
    
    // Расчет энергетического баланса
    const totalEnergy = vectors.reduce((sum, v) => sum + v.length, 0);
    const balanceRatio = Math.min(...vectors.map(v => v.length)) / Math.max(...vectors.map(v => v.length));
    
    let interpretation = `
    <div class="advanced-interpretation">
        <h3 style="color: #40E0D0; text-align: center; margin-bottom: 20px;">🔮 Глубинная Эзотерическая Интерпретация</h3>
        
        <div class="interpretation-section" style="background: rgba(64, 224, 208, 0.1); border-left: 4px solid #40E0D0; padding: 15px; margin: 15px 0; border-radius: 8px;">
            <h4 style="color: #40E0D0; margin-bottom: 10px;">🌟 ГЛУБИННЫЙ АНАЛИЗ ДУШИ</h4>
            <p><strong>Доминирующий вектор:</strong> <span style="color: ${dominant.color};">${dominant.name}</span> (${(dominant.length * 100).toFixed(1)}% активности)</p>
            <p><strong>Кармическое предназначение:</strong> ${getKarmicMission(dominant, rawValues)}</p>
            <p><strong>Духовные дары:</strong> ${getSpiritualGifts(vectors, rawValues)}</p>
        </div>
        
        <div class="interpretation-section" style="background: rgba(138, 43, 226, 0.1); border-left: 4px solid #8A2BE2; padding: 15px; margin: 15px 0; border-radius: 8px;">
            <h4 style="color: #8A2BE2; margin-bottom: 10px;">🔄 ЖИЗНЕННЫЕ ЦИКЛЫ И ТРАНСФОРМАЦИИ</h4>
            <p><strong>Текущий возраст:</strong> ${calculateAge(birthDate)} лет</p>
            <p><strong>Ключевые периоды силы:</strong> ${getKeyPeriods(rawValues, birthDate)}</p>
            <p><strong>Ближайшая духовная инициация:</strong> ${getNextInitiation(rawValues, birthDate)}</p>
        </div>
        
        <div class="interpretation-section" style="background: rgba(255, 215, 0, 0.1); border-left: 4px solid #FFD700; padding: 15px; margin: 15px 0; border-radius: 8px;">
            <h4 style="color: #FFD700; margin-bottom: 10px;">💖 ОТНОШЕНИЯ И СОВМЕСТИМОСТЬ</h4>
            <p><strong>Тип партнера для роста:</strong> ${getPartnerType(moonSun, akashi)}</p>
            <p><strong>Кармические уроки в отношениях:</strong> ${getRelationshipLessons(karma, rawValues)}</p>
        </div>
        
        <div class="interpretation-section" style="background: rgba(0, 128, 128, 0.1); border-left: 4px solid #008080; padding: 15px; margin: 15px 0; border-radius: 8px;">
            <h4 style="color: #008080; margin-bottom: 10px;">🎯 ПРОФЕССИЯ И ТВОРЧЕСТВО</h4>
            <p><strong>Профессиональное призвание:</strong> ${getProfessionalCalling(pythagorean, magic)}</p>
            <p><strong>Творческие способности:</strong> ${getCreativeAbilities(vectors)}</p>
        </div>
        
        <div class="interpretation-section" style="background: rgba(34, 139, 34, 0.1); border-left: 4px solid #228B22; padding: 15px; margin: 15px 0; border-radius: 8px;">
            <h4 style="color: #228B22; margin-bottom: 10px;">🌿 ЗДОРОВЬЕ И ЭНЕРГЕТИКА</h4>
            <p><strong>Энергетический баланс:</strong> ${balanceRatio > 0.7 ? 'Гармоничный' : 'Требует внимания'} (${(balanceRatio * 100).toFixed(1)}%)</p>
            <p><strong>Энергетические особенности:</strong> ${getEnergeticFeatures(totalEnergy, vectors)}</p>
            <p><strong>Рекомендации по здоровью:</strong> ${getHealthRecommendations(dominant, moonSun)}</p>
        </div>
        
        <div class="interpretation-section" style="background: rgba(75, 0, 130, 0.1); border-left: 4px solid #4B0082; padding: 15px; margin: 15px 0; border-radius: 8px;">
            <h4 style="color: #4B0082; margin-bottom: 10px;">🧘 ДУХОВНЫЙ ПУТЬ</h4>
            <p><strong>Подходящие практики:</strong> ${getSpiritualPractices(akashi, dominant)}</p>
            <p><strong>Развитие интуиции:</strong> ${getIntuitionDevelopment(moonSun, akashi)}</p>
        </div>
        
        <div class="interpretation-section" style="background: rgba(255, 20, 147, 0.1); border-left: 4px solid #FF1493; padding: 15px; margin: 15px 0; border-radius: 8px;">
            <h4 style="color: #FF1493; margin-bottom: 10px;">💎 КОНКРЕТНЫЕ РЕКОМЕНДАЦИИ</h4>
            <p><strong>Что развивать сейчас:</strong> ${getCurrentDevelopmentArea(secondary, birthDate)}</p>
            <p><strong>От чего отходить:</strong> ${getWhatToAvoid(vectors, rawValues)}</p>
            <p><strong>Благоприятные периоды:</strong> ${getFavorablePeriods(birthDate, rawValues)}</p>
        </div>
    </div>`;
    
    return interpretation;
}

// Вспомогательные функции для детальной интерпретации
function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate.year, birthDate.month - 1, birthDate.day);
    return today.getFullYear() - birth.getFullYear();
}

function getKarmicMission(dominant, rawValues) {
    const missions = {
        'Квадрат Пифагора': 'Обучение мудрости и передача знаний через жизненный опыт',
        'Магический Квадрат': 'Трансформация энергий и создание магических изменений в мире',
        'Матрица/Карма': 'Отработка кармических долгов и освобождение родовых программ',
        'Луна/Солнце': 'Гармонизация мужского и женского начал, баланс логики и интуиции',
        'Акаши/Душа': 'Служение как проводник космических энергий и хранитель древних знаний'
    };
    return missions[dominant.name] || 'Индивидуальный путь духовного развития';
}

function getSpiritualGifts(vectors, rawValues) {
    const gifts = [];
    vectors.forEach(v => {
        if (v.length > 0.7) {
            const giftMap = {
                'Квадрат Пифагора': 'ясновидение и числовая магия',
                'Магический Квадрат': 'энергетическое целительство',
                'Матрица/Карма': 'видение кармических связей',
                'Луна/Солнце': 'астрологическая интуиция',
                'Акаши/Душа': 'чтение хроник Акаши'
            };
            if (giftMap[v.name]) gifts.push(giftMap[v.name]);
        }
    });
    return gifts.length ? gifts.join(', ') : 'интуитивное познание и эмпатия';
}

function getKeyPeriods(rawValues, birthDate) {
    const age = calculateAge(birthDate);
    const cycles = [7, 14, 21, 28, 35, 42, 49, 56, 63, 70];
    const nextCycle = cycles.find(c => c > age) || cycles[cycles.length - 1];
    return `${nextCycle - 3}-${nextCycle + 3} лет (пик в ${nextCycle} лет)`;
}

function getNextInitiation(rawValues, birthDate) {
    const age = calculateAge(birthDate);
    const initiations = {
        21: 'Духовное пробуждение',
        28: 'Кармическое возвращение',
        35: 'Мастерство и служение',
        42: 'Мудрость и наставничество',
        49: 'Космическое сознание'
    };
    
    for (let initAge of Object.keys(initiations).map(Number)) {
        if (initAge > age) {
            return `${initiations[initAge]} (через ${initAge - age} лет)`;
        }
    }
    return 'Переход в роль духовного учителя';
}

function getPartnerType(moonSun, akashi) {
    const balance = moonSun.length / akashi.length;
    if (balance > 1.2) return 'Интуитивный и эмоциональный партнер для баланса логики';
    if (balance < 0.8) return 'Рациональный и земной партнер для заземления энергий';
    return 'Духовно развитый партнер для совместного роста';
}

function getRelationshipLessons(karma, rawValues) {
    const lessons = [
        'Освобождение от созависимости',
        'Обучение безусловной любви',
        'Развитие здоровых границ',
        'Трансформация ревности в доверие'
    ];
    return lessons[karma.value % lessons.length];
}

function getProfessionalCalling(pythagorean, magic) {
    const callings = {
        high_pythagoras: 'Образование, консультирование, исследования',
        high_magic: 'Творчество, искусство, инновации',
        balanced: 'Руководство, предпринимательство, социальные проекты'
    };
    
    if (pythagorean.length > magic.length * 1.3) return callings.high_pythagoras;
    if (magic.length > pythagorean.length * 1.3) return callings.high_magic;
    return callings.balanced;
}

function getCreativeAbilities(vectors) {
    const abilities = [];
    vectors.forEach(v => {
        if (v.length > 0.6) {
            const abilityMap = {
                'Квадрат Пифагора': 'аналитическое мышление',
                'Магический Квадрат': 'художественное творчество',
                'Матрица/Карма': 'психологическое понимание',
                'Луна/Солнце': 'музыкальные способности',
                'Акаши/Душа': 'мистическое творчество'
            };
            if (abilityMap[v.name]) abilities.push(abilityMap[v.name]);
        }
    });
    return abilities.join(', ') || 'интуитивное творчество';
}

function getEnergeticFeatures(totalEnergy, vectors) {
    if (totalEnergy > 3.5) return 'Высокий энергетический потенциал, склонность к лидерству';
    if (totalEnergy < 2.5) return 'Глубокая интроспективная натура, потребность в уединении';
    return 'Сбалансированная энергетика, способность к адаптации';
}

function getHealthRecommendations(dominant, moonSun) {
    const recommendations = {
        'Квадрат Пифагора': 'Умственная гигиена, медитация, регулярный отдых',
        'Магический Квадрат': 'Физическая активность, работа с кристаллами',
        'Матрица/Карма': 'Эмоциональная терапия, очищающие практики',
        'Луна/Солнце': 'Режим сна, лунные циклы, йога',
        'Акаши/Душа': 'Духовные практики, энергетическое очищение'
    };
    return recommendations[dominant.name] || 'Холистический подход к здоровью';
}

function getSpiritualPractices(akashi, dominant) {
    const practices = [];
    if (akashi.length > 0.7) practices.push('медитация на хроники Акаши');
    if (dominant.name === 'Луна/Солнце') practices.push('астрологические практики');
    if (dominant.name === 'Магический Квадрат') practices.push('энергетические техники');
    practices.push('ежедневная рефлексия', 'работа со сновидениями');
    return practices.slice(0, 3).join(', ');
}

function getIntuitionDevelopment(moonSun, akashi) {
    if (moonSun.length > akashi.length) {
        return 'Развитие через астрологию и лунные циклы';
    }
    return 'Медитативные практики и работа с внутренним знанием';
}

function getCurrentDevelopmentArea(secondary, birthDate) {
    const areas = {
        'Квадрат Пифагора': 'Системное мышление и планирование',
        'Магический Квадрат': 'Творческое самовыражение',
        'Матрица/Карма': 'Эмоциональный интеллект',
        'Луна/Солнце': 'Интуитивные способности',
        'Акаши/Душа': 'Духовные практики'
    };
    return areas[secondary.name] || 'Личностное развитие';
}

function getWhatToAvoid(vectors, rawValues) {
    const weakest = vectors.reduce((min, v) => v.length < min.length ? v : min);
    const avoidMap = {
        'Квадрат Пифагора': 'Излишнего анализа и перфекционизма',
        'Магический Квадрат': 'Энергетического истощения',
        'Матрица/Карма': 'Погружения в негативные эмоции',
        'Луна/Солнце': 'Эмоциональной нестабильности',
        'Акаши/Душа': 'Отрыва от реальности'
    };
    return avoidMap[weakest.name] || 'Крайностей в поведении';
}

function getFavorablePeriods(birthDate, rawValues) {
    const month = birthDate.month;
    const seasons = {
        1: 'Зима: время интроспекции', 2: 'Зима: планирование будущего', 3: 'Весна: новые начинания',
        4: 'Весна: активный рост', 5: 'Весна: творческий подъем', 6: 'Лето: социальная активность',
        7: 'Лето: максимальная энергия', 8: 'Лето: материализация планов', 9: 'Осень: сбор урожая',
        10: 'Осень: мудрость и анализ', 11: 'Осень: трансформация', 12: 'Зима: завершение циклов'
    };
    
    const favorable = [];
    for (let i = 1; i <= 12; i++) {
        if (Math.abs(i - month) <= 2 || Math.abs(i - month) >= 10) {
            favorable.push(seasons[i]);
        }
    }
    return favorable.slice(0, 2).join(', ');
}

// Глобальная функция для интеграции с основным приложением
async function enhanceWithGigaChat(calculationResults) {
    try {
        // Показываем индикатор загрузки
        const interpretationDiv = document.getElementById('interpretation_giga');
        interpretationDiv.innerHTML = `
        <div id="gigachat-loading" style="
            text-align: center;
            padding: 20px;
            background: rgba(64, 224, 208, 0.1);
            border-radius: 8px;
            margin: 20px 0;
        ">
            <p style="color: #40E0D0;">🤖 Генерируем расширенную интерпретацию...</p>
            <div style="
                width: 50px;
                height: 50px;
                border: 3px solid #40E0D0;
                border-top: 3px solid transparent;
                border-radius: 50%;
                animation: spin 1s linear infinite;
                margin: 10px auto;
            "></div>
        </div>
        <style>
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        </style>`;

        // Имитируем время обработки для лучшего UX
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Генерируем расширенную локальную интерпретацию
        const enhancedInterpretation = generateAdvancedLocalInterpretation(calculationResults);
        
        // Убираем индикатор загрузки и добавляем результат
        document.getElementById('gigachat-loading').remove();
        interpretationDiv.innerHTML += enhancedInterpretation;

        console.log('Расширенная локальная интерпретация сгенерирована успешно');

    } catch (error) {
        // Убираем индикатор загрузки
        const loadingDiv = document.getElementById('gigachat-loading');
        if (loadingDiv) loadingDiv.remove();

        // Показываем ошибку пользователю
        const interpretationDiv = document.getElementById('interpretation');
        interpretationDiv.innerHTML += `
        <div style="
            background: rgba(255, 69, 0, 0.1);
            border-left: 4px solid #FF4500;
            padding: 15px;
            margin: 15px 0;
            border-radius: 8px;
            color: #FF4500;
        ">
            <strong>⚠️ Ошибка генерации расширенной интерпретации:</strong><br>
            ${error.message}
        </div>`;

        console.error('Ошибка расширенной интерпретации:', error);
    }
}

// Экспорт для использования в других модулях
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GigaChatIntegration, enhanceWithGigaChat };
} else {
    window.GigaChatIntegration = GigaChatIntegration;
    window.enhanceWithGigaChat = enhanceWithGigaChat;
}