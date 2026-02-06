(function () { // Оборачиваем код в IIFE, чтобы не засорять глобальную область видимости; можно убрать, если это не важно
    const walletInput = document.getElementById("walletAmount"); // Поле ввода; можно поменять id в HTML и здесь
    const walletLabel = document.querySelector("label[for=\"walletAmount\"]"); // Подпись к полю; можно выбрать другой селектор
    const submitBtn = document.getElementById("submitBtn"); // Кнопка отправки; можно сменить id
    const responseBox = document.getElementById("responseBox"); // Контейнер для ответа; можно менять селектор
    const responseText = document.getElementById("responseText"); // Текст ответа; можно менять селектор

    let step = 1; // Текущий шаг: 1 — деньги, 2 — цена, 3 — трёхзначное число; можно начать с другого шага
    let savedWallet = 0; // Сохранённая сумма денег; можно переименовать

    const parseNumber = (value) => { // Функция парсинга числа; можно заменить своей логикой
        const normalized = value.replace(",", ".").trim(); // Нормализуем ввод, чтобы допускать запятую; можно убрать замену
        return Number.parseFloat(normalized); // Преобразуем в число; можно использовать Number()
    }; // Конец parseNumber; можно оставить

    const showResponse = (message) => { // Функция вывода текста; можно менять формат
        responseText.textContent = message; // Записываем сообщение; можно использовать innerHTML
        responseBox.classList.add("show"); // Показываем блок ответа; можно менять класс
    }; // Конец showResponse; можно оставить

    submitBtn.addEventListener("click", () => { // Обработчик клика по кнопке; можно заменить на submit формы
        const inputValue = parseNumber(walletInput.value); // Берём и парсим текущее значение поля

        if (step === 1) { // Шаг 1: спрашиваем деньги
            if (!Number.isFinite(inputValue) || inputValue < 0) { // Проверка суммы на корректность
                showResponse("Введите корректную сумму денег в кошельке."); // Сообщение об ошибке
                return; // Прерываем обработчик
            } // Конец проверки суммы

            savedWallet = inputValue; // Сохраняем сумму денег
            walletLabel.textContent = "Сколько стоит одна шоколадка?"; // Меняем подпись на следующий вопрос
            walletInput.placeholder = "Например: 85"; // Меняем подсказку ввода
            walletInput.value = ""; // Очищаем поле
            showResponse("Теперь введите цену одной шоколадки."); // Показываем подсказку пользователю
            step = 2; // Переходим ко второму шагу
            return; // Прерываем обработчик
        } // Конец шага 1

        if (step === 2) { // Шаг 2: цена шоколадки
            if (!Number.isFinite(inputValue) || inputValue <= 0) { // Проверка цены на корректность
                showResponse("Введите корректную стоимость шоколадки."); // Сообщение об ошибке
                return; // Прерываем обработчик
            } // Конец проверки цены

            const chocolates = Math.floor(savedWallet / inputValue); // Сколько шоколадок можно купить
            const remainder = savedWallet - chocolates * inputValue; // Сколько денег останется
            showResponse(`Можно купить ${chocolates} шоколадок(у), остаток денег: ${remainder.toFixed(2)}.`); // Вывод результата
            walletLabel.textContent = "Введите любое трёхзначное число"; // Готовим следующий вопрос
            walletInput.placeholder = "Например: 123"; // Обновляем подсказку
            walletInput.value = ""; // Очищаем поле
            step = 3; // Переходим к третьему шагу
            return; // Прерываем обработчик
        } // Конец шага 2

        if (step === 3) { // Шаг 3: разворот трёхзначного числа
            const intValue = Math.trunc(inputValue); // Преобразуем в целое; можно использовать parseInt
            if (!Number.isFinite(intValue) || intValue < 100 || intValue > 999) { // Проверка трёхзначности
                showResponse("Введите корректное трёхзначное число."); // Сообщение об ошибке
                return; // Прерываем обработчик
            } // Конец проверки числа

            const reversed = intValue.toString().split("").reverse().join(""); // Разворачиваем число строковым способом
            showResponse(`Число наоборот: ${reversed}.`); // Показываем результат
            walletLabel.textContent = "Сколько денег в кошельке?"; // Возвращаем первый вопрос
            walletInput.placeholder = "Например: 500"; // Возвращаем первоначальную подсказку
            walletInput.value = ""; // Очищаем поле
            step = 1; // Сбрасываем шаг к началу
            return; // Прерываем обработчик
        } // Конец шага 3
    }); // Конец обработчика клика
})(); // Конец IIFE
