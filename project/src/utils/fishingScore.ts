import { FishingData } from '../lib/supabase';

export interface FishScore {
  species: string;
  score: number;
  factors: string[];
}

function getMoonScore(moonPhase: number): number {
  if (moonPhase >= 12 && moonPhase <= 18) return 10;
  if (moonPhase >= 0 && moonPhase <= 4) return 9;
  if (moonPhase >= 26 && moonPhase <= 29.53) return 9;
  if (moonPhase >= 8 && moonPhase <= 12) return 7;
  if (moonPhase >= 18 && moonPhase <= 22) return 7;
  return 5;
}

function getTimeScore(hour: number, sunrise: number, sunset: number): number {
  const sunriseHour = new Date(sunrise * 1000).getHours();
  const sunsetHour = new Date(sunset * 1000).getHours();

  if ((hour >= sunriseHour - 1 && hour <= sunriseHour + 2) ||
      (hour >= sunsetHour - 2 && hour <= sunsetHour + 1)) {
    return 10;
  }

  if (hour >= 5 && hour <= 9) return 8;
  if (hour >= 18 && hour <= 22) return 8;
  if (hour >= 22 || hour <= 5) return 6;
  return 4;
}

function getSeasonScore(month: number, species: string): number {
  if (species === 'Spigola') {
    if (month >= 9 && month <= 11) return 10;
    if (month >= 3 && month <= 5) return 9;
    if (month === 12 || month <= 2) return 7;
    return 6;
  }

  if (species === 'Orata') {
    if (month >= 4 && month <= 6) return 10;
    if (month >= 9 && month <= 10) return 9;
    if (month >= 7 && month <= 8) return 7;
    return 5;
  }

  if (species === 'Mormora') {
    if (month >= 5 && month <= 9) return 10;
    if (month >= 4 || month === 10) return 8;
    return 5;
  }

  if (species === 'Sarago') {
    if (month >= 6 && month <= 9) return 10;
    if (month >= 4 && month <= 5) return 8;
    if (month >= 10 && month <= 11) return 7;
    return 5;
  }

  return 5;
}

function getWindScore(windSpeed: number, species: string): number {
  if (species === 'Spigola') {
    if (windSpeed >= 15 && windSpeed <= 25) return 10;
    if (windSpeed >= 10 && windSpeed <= 30) return 8;
    if (windSpeed >= 5 && windSpeed <= 35) return 6;
    return 4;
  }

  if (windSpeed <= 10) return 10;
  if (windSpeed <= 20) return 7;
  if (windSpeed <= 30) return 5;
  return 3;
}

function getWaveScore(waveHeight: number, species: string): number {
  if (species === 'Spigola') {
    if (waveHeight >= 0.5 && waveHeight <= 1.5) return 10;
    if (waveHeight >= 0.3 && waveHeight <= 2) return 8;
    return 6;
  }

  if (waveHeight <= 0.5) return 10;
  if (waveHeight <= 1) return 8;
  if (waveHeight <= 1.5) return 6;
  return 4;
}

function getWaterTempScore(temp: number, species: string): number {
  if (species === 'Spigola') {
    if (temp >= 12 && temp <= 18) return 10;
    if (temp >= 10 && temp <= 20) return 8;
    return 6;
  }

  if (species === 'Orata') {
    if (temp >= 16 && temp <= 22) return 10;
    if (temp >= 14 && temp <= 24) return 8;
    return 6;
  }

  if (temp >= 15 && temp <= 23) return 10;
  if (temp >= 12 && temp <= 25) return 8;
  return 6;
}

export function calculateFishingScores(data: FishingData): FishScore[] {
  const now = new Date();
  const hour = now.getHours();
  const month = now.getMonth() + 1;

  const species = ['Spigola', 'Orata', 'Mormora', 'Sarago'];
  const scores: FishScore[] = [];

  for (const fish of species) {
    const moonScore = getMoonScore(data.moon.phase);
    const timeScore = getTimeScore(hour, data.weather.sunrise, data.weather.sunset);
    const seasonScore = getSeasonScore(month, fish);
    const windScore = getWindScore(data.weather.windSpeed, fish);
    const waveScore = getWaveScore(data.sea.waveHeight, fish);
    const tempScore = getWaterTempScore(data.sea.waterTemp, fish);

    const weights = {
      moon: 0.15,
      time: 0.25,
      season: 0.20,
      wind: 0.15,
      wave: 0.15,
      temp: 0.10,
    };

    const totalScore = Math.round(
      moonScore * weights.moon +
      timeScore * weights.time +
      seasonScore * weights.season +
      windScore * weights.wind +
      waveScore * weights.wave +
      tempScore * weights.temp
    );

    const factors: string[] = [];
    if (moonScore >= 9) factors.push('Luna favorevole');
    if (timeScore >= 9) factors.push('Orario ottimale');
    if (seasonScore >= 9) factors.push('Stagione ideale');
    if (windScore >= 9) factors.push('Vento perfetto');
    if (waveScore >= 9) factors.push('Mare calmo');

    scores.push({
      species: fish,
      score: Math.min(10, Math.max(1, totalScore)),
      factors,
    });
  }

  return scores;
}

export function getBestTimeSlots(data: FishingData): Array<{ time: string; rating: number }> {
  const slots: Array<{ time: string; rating: number }> = [];
  const sunriseHour = new Date(data.weather.sunrise * 1000).getHours();
  const sunsetHour = new Date(data.weather.sunset * 1000).getHours();

  const timeRanges = [
    { start: sunriseHour - 1, end: sunriseHour + 2, rating: 5 },
    { start: sunsetHour - 2, end: sunsetHour + 1, rating: 5 },
    { start: 5, end: 9, rating: 4 },
    { start: 18, end: 22, rating: 4 },
    { start: 10, end: 13, rating: 2 },
    { start: 14, end: 17, rating: 2 },
    { start: 22, end: 24, rating: 3 },
    { start: 0, end: 5, rating: 3 },
  ];

  for (const range of timeRanges) {
    const startTime = range.start < 10 ? `0${range.start}:00` : `${range.start}:00`;
    const endTime = range.end < 10 ? `0${range.end}:00` : `${range.end}:00`;
    slots.push({
      time: `${startTime} - ${endTime}`,
      rating: range.rating,
    });
  }

  return slots.sort((a, b) => b.rating - a.rating).slice(0, 6);
}
