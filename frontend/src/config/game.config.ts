export const GAME_CONFIG = {
    title: 'Новый год 2027',
  
    subtitle: 'У каждой истории есть начало.',
  
    version: '0.1.0',
  
    language: 'ru',
  
    chapters: {
      newYear: {
        id: 1,
        title: 'Новогоднее приключение',
        available: true,
      },
  
      birthday: {
        id: 2,
        title: 'Продолжение следует...',
        available: false,
      },
    },

    loadingTips: [
        'Город готовится к наступлению Нового года...',
        'Тебя ждут новые приключения...',
        'Каждое решение имеет значение...',
        'В эту ночь возможно всё...',
      ],
  
    settings: {
      snowfall: true,
      snowflakeCount: 50,
      music: true,
      soundEffects: true,
      loadingDuration: 20000,
    },
  } as const