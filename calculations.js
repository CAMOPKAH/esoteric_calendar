// Esoteric Calculations Module
class EsotericCalculator {
    constructor() {
        this.vectors = [
            { name: 'Квадрат Пифагора', color: '#0000FF', angle: 0, description: 'Число жизненного пути на основе пифагорейской нумерологии' },
            { name: 'Магический Квадрат', color: '#800080', angle: 72, description: 'Энергетический код через квадрат числа жизненного пути' },
            { name: 'Матрица/Карма', color: '#008000', angle: 144, description: 'Кармическое бремя и духовные задачи' },
            { name: 'Луна/Солнце', color: '#FFD700', angle: 216, description: 'Небесное влияние космических тел' },
            { name: 'Акаши/Душа', color: '#40E0D0', angle: 288, description: 'Число души и интуитивная глубина' }
        ];
    }

    // Parse date string to day, month, year
    parseDate(dateString) {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) {
            throw new Error('Неверный формат даты');
        }
        
        const day = date.getDate();
        const month = date.getMonth() + 1; // JavaScript months are 0-indexed
        const year = date.getFullYear();
        
        if (year < 1900 || year > new Date().getFullYear()) {
            throw new Error('Год должен быть между 1900 и текущим годом');
        }
        
        return { day, month, year };
    }

    // Helper function to sum digits until single digit (except master numbers)
    sumToSingleDigit(number, keepMasterNumbers = false) {
        while (number > 9) {
            if (keepMasterNumbers && (number === 11 || number === 22 || number === 33)) {
                break;
            }
            const digits = number.toString().split('').map(Number);
            number = digits.reduce((sum, digit) => sum + digit, 0);
        }
        return number;
    }

    // Vector 1: Pythagorean Square (Life Path Number + Full Matrix)
    calculatePythagoreanSquare(day, month, year) {
        // Format date as DDMMYYYY and count digit frequencies
        const dateString = day.toString().padStart(2, '0') + 
                          month.toString().padStart(2, '0') + 
                          year.toString();
        
        const digits = dateString.split('').map(Number);
        
        // Count frequency of each digit (1-9, ignore 0)
        const matrix = {
            1: 0, 2: 0, 3: 0,
            4: 0, 5: 0, 6: 0,
            7: 0, 8: 0, 9: 0
        };
        
        digits.forEach(digit => {
            if (digit >= 1 && digit <= 9) {
                matrix[digit]++;
            }
        });
        
        // Calculate life path number for vector representation
        let sum = digits.reduce((acc, digit) => acc + digit, 0);
        
        // Keep master numbers 11, 22, 33
        let lifePathNumber;
        if (sum === 11 || sum === 22 || sum === 33) {
            lifePathNumber = sum;
        } else {
            lifePathNumber = this.sumToSingleDigit(sum);
        }
        
        return {
            lifePathNumber: lifePathNumber,
            matrix: matrix,
            matrixAnalysis: this.analyzePythagoreanMatrix(matrix),
            dateString: dateString
        };
    }

    // Analyze Pythagorean Matrix (3x3 grid)
    analyzePythagoreanMatrix(matrix) {
        const analysis = {
            characteristics: {},
            lines: {},
            summary: ''
        };
        
        // Analyze each cell (1-9) based on frequency
        for (let digit = 1; digit <= 9; digit++) {
            const count = matrix[digit];
            analysis.characteristics[digit] = this.getMatrixCellAnalysis(digit, count);
        }
        
        // Analyze lines (rows, columns, diagonals)
        // Row 1 (1-2-3): Целеустремленность
        const row1Sum = matrix[1] + matrix[2] + matrix[3];
        analysis.lines.row1 = {
            name: 'Целеустремленность',
            value: row1Sum,
            description: this.getLineAnalysis('purposefulness', row1Sum)
        };
        
        // Row 2 (4-5-6): Семейность
        const row2Sum = matrix[4] + matrix[5] + matrix[6];
        analysis.lines.row2 = {
            name: 'Семейность',
            value: row2Sum,
            description: this.getLineAnalysis('family', row2Sum)
        };
        
        // Row 3 (7-8-9): Стабильность
        const row3Sum = matrix[7] + matrix[8] + matrix[9];
        analysis.lines.row3 = {
            name: 'Стабильность',
            value: row3Sum,
            description: this.getLineAnalysis('stability', row3Sum)
        };
        
        // Column 1 (1-4-7): Самооценка
        const col1Sum = matrix[1] + matrix[4] + matrix[7];
        analysis.lines.col1 = {
            name: 'Самооценка',
            value: col1Sum,
            description: this.getLineAnalysis('self_esteem', col1Sum)
        };
        
        // Column 2 (2-5-8): Быт
        const col2Sum = matrix[2] + matrix[5] + matrix[8];
        analysis.lines.col2 = {
            name: 'Быт',
            value: col2Sum,
            description: this.getLineAnalysis('daily_life', col2Sum)
        };
        
        // Column 3 (3-6-9): Талант
        const col3Sum = matrix[3] + matrix[6] + matrix[9];
        analysis.lines.col3 = {
            name: 'Талант',
            value: col3Sum,
            description: this.getLineAnalysis('talent', col3Sum)
        };
        
        // Diagonal 1 (1-5-9): Духовность
        const diag1Sum = matrix[1] + matrix[5] + matrix[9];
        analysis.lines.diag1 = {
            name: 'Духовность',
            value: diag1Sum,
            description: this.getLineAnalysis('spirituality', diag1Sum)
        };
        
        // Diagonal 2 (3-5-7): Темперамент
        const diag2Sum = matrix[3] + matrix[5] + matrix[7];
        analysis.lines.diag2 = {
            name: 'Темперамент',
            value: diag2Sum,
            description: this.getLineAnalysis('temperament', diag2Sum)
        };
        
        return analysis;
    }
    
    // Get analysis for individual matrix cell
    getMatrixCellAnalysis(digit, count) {
        const cellMeanings = {
            1: { name: 'Характер', trait: 'Сила воли, лидерство, эгоизм' },
            2: { name: 'Энергия', trait: 'Жизненная сила, активность, здоровье' },
            3: { name: 'Интерес', trait: 'Познавательность, точные науки, техника' },
            4: { name: 'Здоровье', trait: 'Физическое состояние, красота тела' },
            5: { name: 'Логика', trait: 'Интуиция, планирование, анализ' },
            6: { name: 'Труд', trait: 'Мастерство, физический труд, искусство' },
            7: { name: 'Удача', trait: 'Везение, фортуна, божественная защита' },
            8: { name: 'Долг', trait: 'Ответственность, доброта, терпимость' },
            9: { name: 'Память', trait: 'Ум, мышление, ясновидение' }
        };
        
        const meanings = cellMeanings[digit];
        let interpretation = '';
        
        if (count === 0) {
            interpretation = `Отсутствие ${meanings.name.toLowerCase()}а. Необходимо развивать эту сферу.`;
        } else if (count === 1) {
            interpretation = `Слабо выраженный ${meanings.name.toLowerCase()}. Требует внимания и развития.`;
        } else if (count === 2) {
            interpretation = `Нормальный уровень. ${meanings.trait}.`;
        } else if (count === 3) {
            interpretation = `Хорошо развитое качество. ${meanings.trait}.`;
        } else if (count === 4) {
            interpretation = `Сильно выраженное качество. ${meanings.trait}.`;
        } else if (count >= 5) {
            interpretation = `Переизбыток качества. Может привести к крайностям в ${meanings.name.toLowerCase()}е.`;
        }
        
        return {
            name: meanings.name,
            count: count,
            trait: meanings.trait,
            interpretation: interpretation
        };
    }
    
    // Get analysis for matrix lines
    getLineAnalysis(lineType, sum) {
        const lineDescriptions = {
            purposefulness: {
                0: 'Отсутствие целеустремленности. Человек не ставит перед собой целей.',
                1: 'Слабая целеустремленность. Цели ставятся, но редко достигаются.',
                2: 'Нормальная целеустремленность. Способность ставить и достигать цели.',
                3: 'Хорошая целеустремленность. Четкое видение целей и путей их достижения.',
                4: 'Сильная целеустремленность. Высокая способность достигать поставленных целей.',
                5: 'Очень сильная целеустремленность. Может быть одержимость целями.'
            },
            family: {
                0: 'Не семейный человек. Семья не является приоритетом.',
                1: 'Слабые семейные качества. Требуется работа над отношениями.',
                2: 'Нормальные семейные качества. Способность к семейной жизни.',
                3: 'Хорошие семейные качества. Семья играет важную роль.',
                4: 'Сильные семейные качества. Семья - основа жизни.',
                5: 'Очень сильная семейная привязанность. Возможна зависимость от семьи.'
            },
            stability: {
                0: 'Нестабильность. Частые перемены и неопределенность.',
                1: 'Слабая стабильность. Периодические изменения в жизни.',
                2: 'Нормальная стабильность. Баланс между постоянством и переменами.',
                3: 'Хорошая стабильность. Умение создавать устойчивую основу.',
                4: 'Сильная стабильность. Постоянство во всех сферах жизни.',
                5: 'Очень сильная стабильность. Может быть консерватизм и боязнь перемен.'
            },
            self_esteem: {
                0: 'Низкая самооценка. Неуверенность в себе.',
                1: 'Слабая самооценка. Периодические сомнения в себе.',
                2: 'Нормальная самооценка. Адекватное восприятие себя.',
                3: 'Хорошая самооценка. Уверенность в своих силах.',
                4: 'Высокая самооценка. Сильная вера в себя.',
                5: 'Завышенная самооценка. Возможны проявления гордыни.'
            },
            daily_life: {
                0: 'Не приспособлен к быту. Проблемы с повседневными делами.',
                1: 'Слабые бытовые навыки. Требуется помощь в повседневной жизни.',
                2: 'Нормальные бытовые способности. Справляется с повседневными задачами.',
                3: 'Хорошие бытовые навыки. Умение организовать быт.',
                4: 'Отличные бытовые способности. Мастер домашних дел.',
                5: 'Чрезмерная озабоченность бытом. Может стать смыслом жизни.'
            },
            talent: {
                0: 'Скрытые таланты. Необходимо их найти и развить.',
                1: 'Слабо выраженные таланты. Требуют развития.',
                2: 'Нормальные способности. Есть таланты в определенных областях.',
                3: 'Хорошие таланты. Ярко выраженные способности.',
                4: 'Сильные таланты. Выдающиеся способности.',
                5: 'Гениальность. Исключительные таланты, требующие реализации.'
            },
            spirituality: {
                0: 'Материалист. Духовность не развита.',
                1: 'Слабая духовность. Эпизодический интерес к духовному.',
                2: 'Нормальная духовность. Баланс материального и духовного.',
                3: 'Хорошая духовность. Развитый внутренний мир.',
                4: 'Сильная духовность. Глубокая связь с высшими силами.',
                5: 'Очень сильная духовность. Может быть отрыв от реальности.'
            },
            temperament: {
                0: 'Флегматик. Спокойный, медлительный темперамент.',
                1: 'Слабый темперамент. Низкая эмоциональность.',
                2: 'Нормальный темперамент. Сбалансированная эмоциональность.',
                3: 'Живой темперамент. Эмоциональная активность.',
                4: 'Сильный темперамент. Высокая эмоциональность.',
                5: 'Очень сильный темперамент. Может быть вспыльчивость и агрессия.'
            }
        };
        
        const maxSum = Math.min(sum, 5);
        return lineDescriptions[lineType][maxSum] || 'Анализ недоступен.';
    }
    calculateMagicSquare(pythagoreanResult) {
        // Square the life path number
        const squared = pythagoreanResult * pythagoreanResult;
        
        // Sum digits and reduce to single digit
        return this.sumToSingleDigit(squared);
    }

    // Vector 3: Matrix/Karma (Karmic Burden)
    calculateMatrixKarma(day, pythagoreanResult) {
        // Check if day is in karmic list
        const karmicDays = [10, 13, 14, 16, 19, 26];
        const K = karmicDays.includes(day) ? day : 0;
        
        // Calculate absolute difference
        return Math.abs(pythagoreanResult - K);
    }

    // Vector 4: Moon/Sun (Celestial Influence)
    calculateMoonSun(day, month) {
        // Sum day and month
        return day + month;
    }

    // Vector 5: Akashi/Soul (Soul Number)
    calculateAkashiSoul(day, month) {
        // Reduce day to single digit if > 9
        const dayReduced = day <= 9 ? day : this.sumToSingleDigit(day);
        
        // Reduce month (1-12 -> 1-3 for Oct, Nov, Dec)
        let monthReduced;
        if (month <= 9) {
            monthReduced = month;
        } else if (month === 10) {
            monthReduced = 1; // 1 + 0
        } else if (month === 11) {
            monthReduced = 2; // 1 + 1
        } else if (month === 12) {
            monthReduced = 3; // 1 + 2
        }
        
        // Sum and reduce to single digit
        const sum = dayReduced + monthReduced;
        return this.sumToSingleDigit(sum);
    }

    // Normalize vector length to range [0.3, 0.8]
    normalizeLength(value, minValue, maxValue) {
        return 0.3 + ((value - minValue) / (maxValue - minValue)) * 0.5;
    }

    // Calculate all vectors for a given birth date
    calculateProfile(birthDate) {
        try {
            const { day, month, year } = this.parseDate(birthDate);
            
            // Calculate all vector values
            const pythagoreanData = this.calculatePythagoreanSquare(day, month, year);
            const pythagorean = pythagoreanData.lifePathNumber;
            const magicSquare = this.calculateMagicSquare(pythagorean);
            const matrixKarma = this.calculateMatrixKarma(day, pythagorean);
            const moonSun = this.calculateMoonSun(day, month);
            const akashiSoul = this.calculateAkashiSoul(day, month);
            
            // Calculate normalized lengths
            const lengths = [
                this.normalizeLength(pythagorean, 1, 33),  // Vector 1: 1-33
                this.normalizeLength(magicSquare, 1, 9),   // Vector 2: 1-9
                this.normalizeLength(matrixKarma, 0, 33),  // Vector 3: 0-33
                this.normalizeLength(moonSun, 2, 43),      // Vector 4: 2-43
                this.normalizeLength(akashiSoul, 1, 9)     // Vector 5: 1-9
            ];
            
            // Prepare results
            const results = {
                rawValues: {
                    pythagorean,
                    magicSquare,
                    matrixKarma,
                    moonSun,
                    akashiSoul
                },
                pythagoreanMatrix: pythagoreanData, // Full matrix analysis
                vectors: this.vectors.map((vector, index) => ({
                    ...vector,
                    value: [pythagorean, magicSquare, matrixKarma, moonSun, akashiSoul][index],
                    length: lengths[index]
                })),
                birthDate: { day, month, year }
            };
            
            return results;
            
        } catch (error) {
            throw new Error(`Calculation error: ${error.message}`);
        }
    }

    getVectorDescription(vectorName, value) {
        const descriptions = {
            'Квадрат Пифагора': {
                1: 'Независимый лидер, пионер духа. Сильная воля, оригинальное мышление, способность начинать новые проекты. Путь первопроходца с высокой самостоятельностью.',
                2: 'Кооперация и дипломатия. Природная способность к сотрудничеству, чувствительность к другим, талант миротворца. Путь через партнерство и взаимодействие.',
                3: 'Творческое самовыражение и коммуникация. Художественные таланты, ораторские способности, оптимизм и вдохновение. Путь через искусство и общение.',
                4: 'Практичность и системность. Трудолюбие, организованность, стремление к стабильности. Путь строителя материального мира через упорный труд.',
                5: 'Свобода и авантюризм. Динамичная энергия, стремление к переменам, любовь к путешествиям. Путь через разнообразный опыт и новые горизонты.',
                6: 'Забота и ответственность. Семейная ориентация, целительские способности, желание служить другим. Путь через любовь, заботу и создание гармонии.',
                7: 'Духовность и аналитика. Глубокий ум, интуиция, стремление к познанию истины. Путь мистика и исследователя внутренних миров.',
                8: 'Материальное мастерство и власть. Бизнес-способности, амбиции, стремление к успеху. Путь через достижения в материальном мире.',
                9: 'Гуманизм и служение. Сострадание, мудрость, желание помогать человечеству. Путь через службу высшим идеалам и завершение циклов.',
                11: 'Мастер интуиции и духовный посланник. Высокая чувствительность, пророческие способности, озарения. Путь духовного учителя и вдохновителя.',
                22: 'Мастер-строитель и визионер. Способность воплощать грандиозные идеи в реальность. Путь архитектора больших проектов и социальных изменений.',
                33: 'Мастер-учитель вселенской любви. Высшее сострадание, способность исцелять и учить. Путь служения человечеству через безусловную любовь.'
            },
            'Магический Квадрат': {
                1: 'Чистая творческая сила первоначала. Энергия новых начинаний, способность материализовать мысли. Первичная сила проявления в физическом мире.',
                2: 'Сбалансированная дуальность манифестации. Гармония противоположностей, способность к кооперативному творению. Энергия партнерского созидания.',
                3: 'Выразительная магия коммуникации. Сила слова, художественное творчество, способность вдохновлять других. Энергия творческого самовыражения.',
                4: 'Стабильная основа материализации. Методичное построение, практическая магия, воплощение идей в конкретные формы. Энергия устойчивого творения.',
                5: 'Динамичная трансформационная энергия. Свобода изменений, авантюрная магия, способность к быстрым превращениям. Энергия динамичных перемен.',
                6: 'Целительная энергия гармонии. Магия исцеления, создание красоты и баланса. Энергия заботливого и восстанавливающего творения.',
                7: 'Мистическая духовная сила. Глубокая интуитивная магия, связь с высшими планами. Энергия трансцендентного познания и внутренней мудрости.',
                8: 'Мощная энергия материальных достижений. Магия успеха, способность к крупным свершениям. Энергия амбициозной и результативной манифестации.',
                9: 'Универсальная энергия завершения. Гуманитарная магия, служение высшим идеалам. Энергия мудрого завершения циклов и передачи знаний.'
            },
            'Матрица/Карма': {
                0: 'Чистая карма - свободный духовный путь. Минимальные кармические долги, возможность свободного выбора направления развития.',
                1: 'Легкие кармические уроки. Мягкое духовное развитие через небольшие жизненные испытания и постепенное осознание.',
                2: 'Кооперативная карма партнерства. Уроки взаимодействия, необходимость учиться сотрудничеству и компромиссам в отношениях.',
                3: 'Карма творческого самовыражения. Необходимость развивать коммуникативные навыки и находить свой уникальный способ творческого проявления.',
                4: 'Карма труда и стабильности. Уроки терпения, настойчивости и систематической работы для достижения материальной стабильности.',
                5: 'Карма свободы и ответственности. Обучение балансу между личной независимостью и обязательствами перед другими.',
                6: 'Карма служения и любви. Уроки безусловной любви, необходимость учиться отдавать и принимать заботу.',
                7: 'Духовная карма познания. Глубокие уроки мудрости, необходимость развития интуиции и внутреннего понимания.',
                8: 'Материальная карма власти. Уроки правильного использования силы и богатства, баланс между мирским успехом и духовностью.',
                9: 'Гуманитарная карма служения. Уроки сострадания и служения человечеству, завершение важных жизненных циклов.',
                10: 'Карма лидерства (кармический день). Особые уроки руководства, необходимость развития аутентичного лидерства без эгоизма.',
                13: 'Карма трансформации (кармический день). Глубокие изменения, смерть и возрождение, радикальная трансформация личности.',
                14: 'Карма ответственной свободы (кармический день). Уроки использования свободы с мудростью и ответственностью.',
                16: 'Карма духовного пробуждения (кармический день). Внезапные озарения, разрушение иллюзий, кардинальные изменения мировоззрения.',
                19: 'Карма Солнца (кармический день). Уроки истинного лидерства, развитие харизмы и способности освещать путь другим.',
                26: 'Карма материального мастерства (кармический день). Сложные уроки использования материальной силы для духовных целей.'
            },
            'Луна/Солнце': {
                5: 'Минимальное небесное влияние. Преимущественно самостоятельный путь с редкими космическими подсказками.',
                10: 'Умеренное космическое влияние. Сбалансированная связь с природными ритмами и интуитивными озарениями.',
                15: 'Сильная лунная связь. Развитая интуиция, эмоциональная глубина, чувствительность к циклам и переменам.',
                20: 'Мощное солнечное влияние. Природное лидерство, витальность, способность вдохновлять и освещать путь другим.',
                25: 'Интенсивная небесная энергия. Сильное космическое выравнивание, способность к предсказаниям и глубокому пониманию.',
                30: 'Гармоничный лунно-солнечный баланс. Интегрированная космическая мудрость, баланс интуиции и действия.',
                35: 'Высокий космический резонанс. Глубокая связь со вселенскими энергиями, способность быть проводником высших сил.',
                40: 'Максимальное космическое влияние. Статус универсального канала и духовного проводника космических энергий.'
            },
            'Акаши/Душа': {
                1: 'Чистая сущность души-первопроходца. Оригинальный духовный план, новаторские идеи в духовном развитии.',
                2: 'Дуальная природа души-посредника. Способность соединять противоположности, быть мостом между мирами.',
                3: 'Творческое выражение души-художника. Артистические духовные дары, способность вдохновлять через красоту.',
                4: 'Приземленная мудрость души-строителя. Практическая духовность, способность воплощать духовные истины в материи.',
                5: 'Свободный дух души-путешественника. Авантюрный духовный путь, исследование различных духовных традиций.',
                6: 'Заботливая энергия души-целителя. Дар духовного исцеления, способность восстанавливать гармонию в других.',
                7: 'Мистическая глубина души-мудреца. Profound духовное понимание, способность проникать в тайны существования.',
                8: 'Могучая миссия души-магистра. Интеграция материального и духовного, способность влиять на большие группы людей.',
                9: 'Универсальное сознание души-учителя. Гуманитарное духовное призвание, служение эволюции человечества.'
            }
        };
        
        // Handle karmic values not in the list
        if (vectorName === 'Матрица/Карма') {
            const specificKarmicDays = [10, 13, 14, 16, 19, 26];
            if (!descriptions[vectorName][value]) {
                if (specificKarmicDays.includes(value)) {
                    return `Особый кармический день ${value}. Интенсивные духовные уроки и значительные жизненные испытания для ускоренного развития.`;
                } else if (value > 26) {
                    return `Тяжелая кармическая нагрузка (${value}). Множественные духовные задачи, требующие глубокой внутренней работы и трансформации.`;
                } else {
                    return `Кармические уроки уровня ${value}. Постепенное духовное развитие через жизненный опыт и осознание.`;
                }
            }
        }
        
        // Handle ranges for Moon/Sun vector
        if (vectorName === 'Луна/Солнце') {
            if (value <= 8) return 'Слабое небесное влияние. Самостоятельный путь с минимальной космической поддержкой.';
            if (value <= 15) return 'Умеренное космическое влияние. Периодические интуитивные озарения и связь с природными ритмами.';
            if (value <= 22) return 'Сильное небесное влияние. Развитая связь с лунными и солнечными циклами, интуитивные способности.';
            if (value <= 30) return 'Интенсивное космическое влияние. Глубокая связь с небесными энергиями и природными циклами.';
            if (value <= 38) return 'Очень высокое небесное влияние. Способность быть проводником космических энергий.';
            return 'Максимальное космическое влияние. Статус космического канала и духовного проводника вселенских сил.';
        }
        
        return descriptions[vectorName] && descriptions[vectorName][value] 
            ? descriptions[vectorName][value]
            : 'Уникальная духовная сигнатура. Индивидуальный путь открытия и самопознания.';
    }

    generateInterpretation(results) {
        return this.generateAdvancedInterpretation(results);
    }

    // Advanced AI-like interpretation engine
    generateAdvancedInterpretation(results) {
        const { vectors, pythagoreanMatrix } = results;
        const [pythagorean, magic, karma, moonSun, akashi] = vectors;
        
        let interpretation = `<div class="interpretation-content">`;
        



         // Detailed vector analysis
        interpretation += `<h4>Подробный анализ векторов:</h4>`;
        
        vectors.forEach((vector, index) => {
            const description = this.getVectorDescription(vector.name, vector.value);
            const strength = vector.length > 0.6 ? 'Сильное' : vector.length > 0.4 ? 'Умеренное' : 'Мягкое';
            
            interpretation += `
            <div class="vector-description" style="border-left: 4px solid ${vector.color}; padding-left: 12px; margin: 15px 0;">
                <h5 style="color: ${vector.color}; margin-bottom: 5px;">
                    ${vector.name} (${vector.value}) - ${strength} Влияние
                </h5>
                <p style="margin: 5px 0; line-height: 1.6;">
                    ${description}
                </p>
            </div>`;
        });
        
       // Advanced combination analysis
        interpretation += `<br><h4>Синтез и Взаимодействие Энергий:</h4>`;
        interpretation += this.analyzeVectorCombinations(vectors);
        
        // Life phase analysis
        interpretation += `<br><h4>Жизненные Этапы и Развитие:</h4>`;
        interpretation += this.analyzeLifePhases(vectors);
        
        // Spiritual mission analysis
        interpretation += `<br><h4>Духовная Миссия и Предназначение:</h4>`;
        interpretation += this.analyzeSpiritualMission(vectors);
        
        // Challenges and opportunities
        interpretation += `<br><h4>Вызовы и Возможности:</h4>`;
        interpretation += this.analyzeChallengesAndOpportunities(vectors);
        
        // Recommendations
        interpretation += `<br><h4>Рекомендации для Гармоничного Развития:</h4>`;
        interpretation += this.generateRecommendations(vectors);


         /*
        // Pythagorean Matrix visualization
        if (pythagoreanMatrix) {
            interpretation += `<h4>Квадрат Пифагора (Психоматрица):</h4>`;
            interpretation += this.renderPythagoreanMatrix(pythagoreanMatrix);
        }
        
       
        
        // Advanced combination analysis
        interpretation += `<br><h4>Синтез и Взаимодействие Энергий:</h4>`;
        interpretation += this.analyzeVectorCombinations(vectors);
        
        // Life phase analysis
        interpretation += `<br><h4>Жизненные Этапы и Развитие:</h4>`;
        interpretation += this.analyzeLifePhases(vectors);
        
        // Spiritual mission analysis
        interpretation += `<br><h4>Духовная Миссия и Предназначение:</h4>`;
        interpretation += this.analyzeSpiritualMission(vectors);
        
        // Challenges and opportunities
        interpretation += `<br><h4>Вызовы и Возможности:</h4>`;
        interpretation += this.analyzeChallengesAndOpportunities(vectors);
        
        // Recommendations
        interpretation += `<br><h4>Рекомендации для Гармоничного Развития:</h4>`;
        interpretation += this.generateRecommendations(vectors);
       
        */
        interpretation += `</div>`;
        
        return interpretation;
    }
    
    // Analyze vector combinations and synergies
    analyzeVectorCombinations(vectors) {
        const [pythagorean, magic, karma, moonSun, akashi] = vectors;
        let analysis = ``;
        
        // Pythagorean + Magic Square synergy
        const lifePathMagicSynergy = this.calculateSynergy(pythagorean.length, magic.length);
        if (lifePathMagicSynergy > 0.7) {
            analysis += `<p><strong style="color: #9932CC">Мощный Творческий Потенциал:</strong> Синергия между числом жизненного пути <strong style="color: ${pythagorean.color}">${pythagorean.value}</strong> и магической энергией <strong style="color: ${magic.color}">${magic.value}</strong> создает исключительные способности к материализации идей. Вы обладаете редким даром превращать мысли в реальность.</p>`;
        }
        
        // Karma + Moon/Sun interaction
        if (karma.length > 0.6 && moonSun.length > 0.6) {
            analysis += `<p><strong style="color: #FF6347">Космическая Карма:</strong> Высокая кармическая нагрузка <strong style="color: ${karma.color}">${karma.value}</strong> усиливается мощным небесным влиянием <strong style="color: ${moonSun.color}">${moonSun.value}</strong>. Это указывает на особую духовную миссию, связанную с космическими ритмами и высшими силами.</p>`;
        }
        
        // Akashi + Pythagorean harmony
        const soulLifeHarmony = Math.abs(akashi.value - (pythagorean.value % 10));
        if (soulLifeHarmony <= 2) {
            analysis += `<p><strong style="color: #20B2AA">Гармония Души и Судьбы:</strong> Число души <strong style="color: ${akashi.color}">${akashi.value}</strong> прекрасно резонирует с жизненным путем <strong style="color: ${pythagorean.color}">${pythagorean.value}</strong>. Это создает естественную гармонию между вашей истинной сущностью и жизненными обстоятельствами.</p>`;
        }
        
        // Triple activation pattern
        const strongVectors = vectors.filter(v => v.length > 0.6);
        if (strongVectors.length >= 3) {
            const colors = strongVectors.map(v => `<strong style="color: ${v.color}">${v.name}</strong>`).join(', ');
            analysis += `<p><strong style="color: #FFD700">Тройная Активация:</strong> Одновременная активация ${colors} создает мощное энергетическое поле. Вы находитесь в периоде интенсивного духовного роста и трансформации.</p>`;
        }
        
        return analysis || `<p>Векторы работают в умеренной гармонии, создавая сбалансированный энергетический профиль.</p>`;
    }
}

// Global calculator instance
const calculator = new EsotericCalculator();

// Extended analysis methods
EsotericCalculator.prototype.analyzeLifePhases = function(vectors) {
    const [pythagorean, magic, karma, moonSun, akashi] = vectors;
    let phases = `<p><strong>Молодость (0-30 лет):</strong> `;
    if (akashi.length > 0.5) phases += `Раннее проявление интуитивных способностей. `;
    if (pythagorean.value <= 5) phases += `Период активного поиска и экспериментов. `;
    else phases += `Раннее понимание жизненного предназначения. `;
    phases += `</p><p><strong>Зрелость (30-60 лет):</strong> `;
    if (magic.length > 0.5) phases += `Пик творческих способностей. `;
    if (karma.length > 0.6) phases += `Интенсивная отработка кармических уроков. `;
    else phases += `Период стабильного развития. `;
    phases += `</p><p><strong>Мудрость (60+ лет):</strong> `;
    if (moonSun.length > 0.5) phases += `Роль духовного наставника. `;
    phases += `Передача накопленной мудрости.</p>`;
    return phases;
};

EsotericCalculator.prototype.analyzeSpiritualMission = function(vectors) {
    const strongest = [...vectors].sort((a, b) => b.length - a.length)[0];
    let mission = `<p><strong style="color: ${strongest.color}">Основная Миссия:</strong> `;
    
    switch (strongest.name) {
        case 'Квадрат Пифагора':
            mission += `Путеводитель и наставник для других людей. `;
            if (strongest.value === 11 || strongest.value === 22 || strongest.value === 33) {
                mission += `Как носитель мастер-числа, вы призваны быть духовным учителем.`;
            } else {
                mission += `Через личный пример помогаете другим найти их путь.`;
            }
            break;
        case 'Магический Квадрат':
            mission += `Творец-манифестор новой реальности. Способность материализовать высшие идеи.`;
            break;
        case 'Матрица/Карма':
            mission += `Кармический целитель. Трансмутация кармических паттернов для исцеления родовых линий.`;
            break;
        case 'Луна/Солнце':
            mission += `Космический проводник. Связь между земными и космическими энергиями.`;
            break;
        case 'Акаши/Душа':
            mission += `Хранитель древней мудрости. Носитель сакральных знаний для новых поколений.`;
            break;
    }
    mission += `</p>`;
    return mission;
};

EsotericCalculator.prototype.analyzeChallengesAndOpportunities = function(vectors) {
    const [pythagorean, magic, karma, moonSun, akashi] = vectors;
    let analysis = `<div style="background: rgba(255,69,0,0.1); padding: 15px; border-radius: 8px; margin: 10px 0;">`;
    analysis += `<h5 style="color: #FF4500;">🔥 Основные Вызовы:</h5>`;
    
    if (karma.length > 0.7) {
        analysis += `<p>• <strong>Кармическая Трансформация:</strong> Высокая кармическая нагрузка требует глубокой внутренней работы.</p>`;
    }
    if (moonSun.length > 0.7) {
        analysis += `<p>• <strong>Энергетическая Чувствительность:</strong> Высокая восприимчивость к космическим влияниям.</p>`;
    }
    
    const weakest = [...vectors].sort((a, b) => a.length - b.length)[0];
    analysis += `<p>• <strong>Недоразвитый Аспект:</strong> Слабое влияние ${weakest.name} требует особого внимания.</p>`;
    
    analysis += `</div><div style="background: rgba(0,128,0,0.1); padding: 15px; border-radius: 8px;">`;
    analysis += `<h5 style="color: #228B22;">🌟 Уникальные Возможности:</h5>`;
    
    if (magic.length > 0.6) {
        analysis += `<p>• <strong>Манифестационная Сила:</strong> Развитая способность к материализации идей.</p>`;
    }
    if (akashi.length > 0.6) {
        analysis += `<p>• <strong>Духовная Мудрость:</strong> Глубокая связь с Акашей дает доступ к универсальным знаниям.</p>`;
    }
    
    const totalEnergy = vectors.reduce((sum, v) => sum + v.length, 0);
    if (totalEnergy > 3) {
        analysis += `<p>• <strong>Высокий Энергетический Потенциал:</strong> Исключительные возможности для духовного роста.</p>`;
    }
    analysis += `</div>`;
    return analysis;
};

EsotericCalculator.prototype.generateRecommendations = function(vectors) {
    const [pythagorean, magic, karma, moonSun, akashi] = vectors;
    const strongest = [...vectors].sort((a, b) => b.length - a.length)[0];
    const weakest = [...vectors].sort((a, b) => a.length - b.length)[0];
    
    let recommendations = `<div style="background: rgba(64,224,208,0.1); padding: 15px; border-radius: 8px;">`;
    recommendations += `<p><strong style="color: ${strongest.color}">Приоритетное Направление:</strong> Развивайте свой главный дар - ${strongest.name.toLowerCase()}. `;
    
    switch (strongest.name) {
        case 'Квадрат Пифагора':
            recommendations += `Станьте наставником, делитесь жизненным опытом.`;
            break;
        case 'Магический Квадрат':
            recommendations += `Занимайтесь творчеством и практиками материализации.`;
            break;
        case 'Матрица/Карма':
            recommendations += `Изучайте кармические законы, практикуйте прощение.`;
            break;
        case 'Луна/Солнце':
            recommendations += `Следуйте лунным циклам, развивайте связь с природой.`;
            break;
        case 'Акаши/Душа':
            recommendations += `Развивайте интуицию, изучайте эзотерические знания.`;
            break;
    }
    recommendations += `</p>`;
    
    recommendations += `<p><strong>Гармонизация:</strong> Уделите внимание развитию <strong style="color: ${weakest.color}">${weakest.name.toLowerCase()}</strong> для энергетического баланса.</p>`;
    
    recommendations += `<p><strong>Духовные Практики:</strong> медитация, `;
    if (moonSun.length > 0.5) recommendations += `работа с лунными циклами, `;
    if (karma.length > 0.5) recommendations += `проработка родовых программ, `;
    if (magic.length > 0.5) recommendations += `визуализация и аффирмации, `;
    recommendations += `ведение духовного дневника.</p></div>`;
    
    return recommendations;
};

EsotericCalculator.prototype.calculateSynergy = function(length1, length2) {
    return (length1 + length2) / 2;
};

// Render Pythagorean Matrix as HTML table
EsotericCalculator.prototype.renderPythagoreanMatrix = function(pythagoreanData) {
    const { matrix, matrixAnalysis, dateString } = pythagoreanData;
    
    let html = `
    <div style="background: rgba(255, 255, 255, 0.05); padding: 15px; border-radius: 8px; margin: 15px 0;">
        <p style="text-align: center; margin-bottom: 15px; color: #40E0D0;">
            Дата рождения: <strong>${dateString}</strong>
        </p>
        
        <!-- 3x3 Matrix Table -->
        <table style="margin: 0 auto; border-collapse: collapse; border: 2px solid #40E0D0;">
            <tr>
                <td style="width: 80px; height: 80px; border: 1px solid #40E0D0; text-align: center; vertical-align: middle; background: rgba(64, 224, 208, 0.1);">
                    <div style="font-size: 24px; color: #40E0D0; font-weight: bold;">${matrix[1] || '-'}</div>
                    <div style="font-size: 10px; color: #C0C0C0;">Характер</div>
                </td>
                <td style="width: 80px; height: 80px; border: 1px solid #40E0D0; text-align: center; vertical-align: middle; background: rgba(64, 224, 208, 0.1);">
                    <div style="font-size: 24px; color: #40E0D0; font-weight: bold;">${matrix[2] || '-'}</div>
                    <div style="font-size: 10px; color: #C0C0C0;">Энергия</div>
                </td>
                <td style="width: 80px; height: 80px; border: 1px solid #40E0D0; text-align: center; vertical-align: middle; background: rgba(64, 224, 208, 0.1);">
                    <div style="font-size: 24px; color: #40E0D0; font-weight: bold;">${matrix[3] || '-'}</div>
                    <div style="font-size: 10px; color: #C0C0C0;">Интерес</div>
                </td>
            </tr>
            <tr>
                <td style="width: 80px; height: 80px; border: 1px solid #40E0D0; text-align: center; vertical-align: middle; background: rgba(64, 224, 208, 0.1);">
                    <div style="font-size: 24px; color: #40E0D0; font-weight: bold;">${matrix[4] || '-'}</div>
                    <div style="font-size: 10px; color: #C0C0C0;">Здоровье</div>
                </td>
                <td style="width: 80px; height: 80px; border: 1px solid #40E0D0; text-align: center; vertical-align: middle; background: rgba(64, 224, 208, 0.1);">
                    <div style="font-size: 24px; color: #40E0D0; font-weight: bold;">${matrix[5] || '-'}</div>
                    <div style="font-size: 10px; color: #C0C0C0;">Логика</div>
                </td>
                <td style="width: 80px; height: 80px; border: 1px solid #40E0D0; text-align: center; vertical-align: middle; background: rgba(64, 224, 208, 0.1);">
                    <div style="font-size: 24px; color: #40E0D0; font-weight: bold;">${matrix[6] || '-'}</div>
                    <div style="font-size: 10px; color: #C0C0C0;">Труд</div>
                </td>
            </tr>
            <tr>
                <td style="width: 80px; height: 80px; border: 1px solid #40E0D0; text-align: center; vertical-align: middle; background: rgba(64, 224, 208, 0.1);">
                    <div style="font-size: 24px; color: #40E0D0; font-weight: bold;">${matrix[7] || '-'}</div>
                    <div style="font-size: 10px; color: #C0C0C0;">Удача</div>
                </td>
                <td style="width: 80px; height: 80px; border: 1px solid #40E0D0; text-align: center; vertical-align: middle; background: rgba(64, 224, 208, 0.1);">
                    <div style="font-size: 24px; color: #40E0D0; font-weight: bold;">${matrix[8] || '-'}</div>
                    <div style="font-size: 10px; color: #C0C0C0;">Долг</div>
                </td>
                <td style="width: 80px; height: 80px; border: 1px solid #40E0D0; text-align: center; vertical-align: middle; background: rgba(64, 224, 208, 0.1);">
                    <div style="font-size: 24px; color: #40E0D0; font-weight: bold;">${matrix[9] || '-'}</div>
                    <div style="font-size: 10px; color: #C0C0C0;">Память</div>
                </td>
            </tr>
        </table>
        
        <!-- Matrix Analysis -->
        <div style="margin-top: 20px;">
            <h5 style="color: #40E0D0; margin-bottom: 10px;">Анализ качеств личности:</h5>
    `;
    
    // Individual cell analysis
    for (let digit = 1; digit <= 9; digit++) {
        const analysis = matrixAnalysis.characteristics[digit];
        if (analysis.count > 0) {
            html += `
            <div style="margin: 8px 0; padding: 8px; background: rgba(255, 255, 255, 0.05); border-radius: 4px;">
                <strong style="color: #40E0D0;">${digit} - ${analysis.name} (${analysis.count}):</strong> 
                <span style="color: #e0e0e0;">${analysis.interpretation}</span>
            </div>`;
        }
    }
    
    // Lines analysis
    html += `
        <h5 style="color: #40E0D0; margin: 15px 0 10px 0;">Анализ линий матрицы:</h5>
    `;
    
    Object.keys(matrixAnalysis.lines).forEach(lineKey => {
        const line = matrixAnalysis.lines[lineKey];
        html += `
        <div style="margin: 8px 0; padding: 8px; background: rgba(255, 255, 255, 0.05); border-radius: 4px;">
            <strong style="color: #40E0D0;">${line.name} (${line.value}):</strong> 
            <span style="color: #e0e0e0;">${line.description}</span>
        </div>`;
    });
    
    html += `
        </div>
    </div>`;
    
    return html;
};