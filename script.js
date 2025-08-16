document.addEventListener('DOMContentLoaded', () => {
    const gForceSlider = document.getElementById('g-force');
    const gValueDisplay = document.getElementById('g-value');
    const brakeButton = document.getElementById('brake-btn');
    const brakeLights = document.querySelectorAll('.brake-light');
    const statusText = document.getElementById('status-text');

    gForceSlider.addEventListener('input', () => {
        const gForce = parseFloat(gForceSlider.value);
        gValueDisplay.textContent = `${gForce.toFixed(2)}g`;
    });

    brakeButton.addEventListener('click', () => {
        const gForce = parseFloat(gForceSlider.value);
        let status = 'Нет торможения';

        // Удаляем все предыдущие классы анимации
        brakeLights.forEach(light => {
            light.classList.remove('on', 'blink-fast', 'strobe');
        });

        // Основная логика симуляции
        if (gForce > 0) {
            if (gForce >= 0.7) {
                // Экстренное торможение
                brakeLights.forEach(light => light.classList.add('strobe'));
                status = 'Экстренное торможение (Стробоскоп)';
            } else if (gForce >= 0.4) {
                // Интенсивное торможение
                brakeLights.forEach(light => light.classList.add('blink-fast'));
                status = 'Интенсивное торможение (Мигание)';
            } else {
                // Плавное торможение
                brakeLights.forEach(light => light.classList.add('on'));
                status = 'Штатное торможение (Постоянный свет)';
            }
        }
        
        statusText.textContent = status;
    });
});