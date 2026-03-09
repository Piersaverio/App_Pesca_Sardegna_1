import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface FishingDataRequest {
  latitude: number;
  longitude: number;
}

function getMoonPhase(date: Date): number {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  let c = 0;
  let e = 0;
  let jd = 0;
  let b = 0;

  if (month < 3) {
    const yearMod = year - 1;
    const monthMod = month + 12;
    c = yearMod / 100;
    e = Math.floor(c / 4);
    jd = 365.25 * (yearMod + 4716);
    b = Math.floor(30.6001 * (monthMod + 1));
  } else {
    c = year / 100;
    e = Math.floor(c / 4);
    jd = 365.25 * (year + 4716);
    b = Math.floor(30.6001 * (month + 1));
  }

  const julian = jd + b + day + e - 1524.5;
  const daysInCycle = julian - 2451549.5;
  const newMoons = daysInCycle / 29.53;
  const phase = (newMoons - Math.floor(newMoons)) * 29.53;

  return phase;
}

function getMoonPhaseName(phase: number): string {
  if (phase < 1.84566) return "Luna Nuova";
  if (phase < 5.53699) return "Crescente";
  if (phase < 9.22831) return "Primo Quarto";
  if (phase < 12.91963) return "Gibbosa Crescente";
  if (phase < 16.61096) return "Luna Piena";
  if (phase < 20.30228) return "Gibbosa Calante";
  if (phase < 23.99361) return "Ultimo Quarto";
  if (phase < 27.68493) return "Calante";
  return "Luna Nuova";
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { latitude, longitude }: FishingDataRequest = await req.json();

    const now = new Date();
    const moonPhase = getMoonPhase(now);
    const moonPhaseName = getMoonPhaseName(moonPhase);

    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${Deno.env.get("OPENWEATHER_API_KEY")}&units=metric&lang=it`;

    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();

    const stormGlassUrl = `https://api.stormglass.io/v2/weather/point?lat=${latitude}&lng=${longitude}&params=waveHeight,windSpeed,windDirection,waterTemperature`;

    const stormGlassResponse = await fetch(stormGlassUrl, {
      headers: {
        'Authorization': Deno.env.get("STORMGLASS_API_KEY") || ''
      }
    });
    const stormGlassData = await stormGlassResponse.json();

    const currentHour = stormGlassData.hours?.[0];

    const result = {
      weather: {
        temp: weatherData.main?.temp || 20,
        windSpeed: weatherData.wind?.speed || 0,
        windDeg: weatherData.wind?.deg || 0,
        description: weatherData.weather?.[0]?.description || "Sereno",
        sunrise: weatherData.sys?.sunrise || 0,
        sunset: weatherData.sys?.sunset || 0,
      },
      sea: {
        waveHeight: currentHour?.waveHeight?.sg || 0.5,
        waterTemp: currentHour?.waterTemperature?.sg || 18,
      },
      moon: {
        phase: moonPhase,
        phaseName: moonPhaseName,
      },
      timestamp: now.toISOString(),
    };

    return new Response(JSON.stringify(result), {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error fetching fishing data:", error);

    return new Response(
      JSON.stringify({
        error: "Errore nel recupero dei dati",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
