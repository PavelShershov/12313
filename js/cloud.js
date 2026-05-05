// js/cloud.js
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx_sclCuGD6sFCjoIb8XdIXHohDV_dp_G34cl6u7LL3un0VjXTRQrvmYTDL0zP3oHEu/exec';

// Создание теста (для организатора)
async function saveTestToCloud(testId, config) {
    const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify({ action: 'createTest', testId, config })
    });
    return await response.json();
}

// Загрузка конфигурации теста (для ученика)
async function loadTestConfig(testId) {
    const response = await fetch(`${SCRIPT_URL}?testId=${testId}`);
    const data = await response.json();
    if (!data.success) throw new Error(data.error || 'Тест не найден');
    return JSON.parse(data.config);
}

// Регистрация ученика
async function registerStudent(testId, studentId, name, email) {
    const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify({
            action: 'registerStudent',
            testId, studentId, name, email
        })
    });
    return await response.json();
}

// Сохранение ответа ученика
async function saveStudentAnswer(testId, studentId, questionIndex, answer, isCorrect) {
    const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify({
            action: 'saveAnswer',
            testId, studentId, questionIndex, answer, isCorrect
        })
    });
    return await response.json();
}