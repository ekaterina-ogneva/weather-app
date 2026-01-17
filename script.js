// Данные погоды для популярных городов (на русском)
const MOCK_WEATHER = {
  'москва': { temp: 5, desc: 'Облачно' },
  'санкт-петербург': { temp: 3, desc: 'Дождь' },
  'сочи': { temp: 18, desc: 'Солнечно' },
  'екатеринбург': { temp: -2, desc: 'Снег' },
  'новосибирск': { temp: -5, desc: 'Пасмурно' },
  'казань': { temp: 2, desc: 'Переменная облачность' },
  'ростов-на-дону': { temp: 10, desc: 'Ясно' },
  'владивосток': { temp: 1, desc: 'Туман' },
  'самара': { temp: 4, desc: 'Лёгкий дождь' },
  'омск': { temp: -7, desc: 'Мороз' }
};

// Элементы интерфейса
const form = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');
const cityNameEl = document.getElementById('city-name');
const tempEl = document.getElementById('temperature');
const descEl = document.getElementById('description');
const errorEl = document.getElementById('error');
const weatherInfo = document.getElementById('weather-info');

// Обработчик формы
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  const key = city.toLowerCase();
  const weather = MOCK_WEATHER[key];

  if (weather) {
    cityNameEl.textContent = city;
    tempEl.textContent = `${weather.temp}°C`;
    descEl.textContent = weather.desc;
    errorEl.classList.add('hidden');
    weatherInfo.classList.remove('hidden');
  } else {
    errorEl.textContent = '❌ Город не найден. Попробуйте: Москва, Сочи, Екатеринбург';
    errorEl.classList.remove('hidden');
    weatherInfo.classList.add('hidden');
  }
});