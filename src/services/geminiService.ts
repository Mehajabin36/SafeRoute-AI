import { GoogleGenAI, Type } from "@google/genai";
import { RouteAnalysis, RouteInput } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeRoute(input: RouteInput): Promise<RouteAnalysis> {
  // Dynamic Mock Data Generation Logic
  const hour = parseInt(input.time.split(':')[0]);
  const isNight = hour >= 20 || hour < 6;
  const isRushHour = (hour >= 7 && hour <= 10) || (hour >= 16 && hour <= 19);
  const isAfternoon = hour > 10 && hour < 16;

  let trafficLevel: 'Low' | 'Medium' | 'High' = isRushHour ? 'High' : isAfternoon ? 'Medium' : 'Low';
  
  // Override traffic level if provided in input
  if (input.trafficLevel && input.trafficLevel !== 'Auto') {
    trafficLevel = input.trafficLevel as 'Low' | 'Medium' | 'High';
  }

  const safetyScoreValue = isNight ? Math.floor(Math.random() * 3) + 5 : Math.floor(Math.random() * 2) + 8; // 5-7 at night, 8-9 at day
  
  // Realistic Route Name Generation
  const isIntercityHeuristic = input.source.toLowerCase() !== input.destination.toLowerCase() && 
                     !input.source.toLowerCase().includes('street') && 
                     !input.destination.toLowerCase().includes('street');

  // Use routeType if provided, otherwise use heuristic
  const isHighway = input.routeType === 'Highway' || (input.routeType === 'Auto' && isIntercityHeuristic);
  const isUrban = input.routeType === 'Urban' || (input.routeType === 'Auto' && !isIntercityHeuristic);

  let selectedRoute = "";
  if (isHighway) {
    const intercityRoutes = [
      `NH66 via ${input.source}`,
      `${input.source}-${input.destination} Expressway`,
      `National Highway ${Math.floor(Math.random() * 100 + 1)}`,
      `State Highway 42 (${input.source} Link)`,
      `Coastal Highway via ${input.destination}`
    ];
    selectedRoute = intercityRoutes[Math.floor(Math.random() * intercityRoutes.length)];
  } else {
    const intracityRoutes = [
      `${input.source} Main Road`,
      `${input.destination} Bypass Road`,
      "Inner Ring Road",
      "City Center Link Road",
      "Grand Trunk Road Extension"
    ];
    selectedRoute = intracityRoutes[Math.floor(Math.random() * intracityRoutes.length)];
  }

  const safetyTips: string[] = [];
  safetyTips.push("Keep your doors locked at all times.");
  safetyTips.push("Share your live location with a trusted contact.");

  if (isNight) {
    safetyTips.push("Be extra alert on dark roads and avoid isolated stretches.");
    safetyTips.push("Ensure all your vehicle lights are working correctly.");
  }

  if (trafficLevel === 'High') {
    safetyTips.push("Expect congestion; stay patient and avoid aggressive maneuvers.");
    safetyTips.push("Try to avoid the rush by taking alternative side streets if possible.");
  }

  if (isHighway) {
    safetyTips.push("Maintain steady speed and strict lane discipline on the highway.");
    safetyTips.push("Use indicators well in advance before changing lanes.");
  }

  if (isUrban) {
    safetyTips.push("Watch out for pedestrians and strictly follow traffic signals.");
    safetyTips.push("Be mindful of cyclists and two-wheelers in city traffic.");
  }

  const mockData: RouteAnalysis = {
    bestRoute: {
      name: selectedRoute,
      distance: `${(Math.random() * 15 + 5).toFixed(1)} km`,
      duration: `${Math.floor(Math.random() * 20 + 15)} mins`,
      description: `This route from ${input.source} to ${input.destination} is optimized for ${isNight ? 'visibility and safety' : 'speed and efficiency'} during the ${isNight ? 'night' : 'day'}.`
    },
    trafficStatus: {
      level: trafficLevel,
      prediction: trafficLevel === 'High' ? "Heavy congestion expected due to peak hour volume." : 
                  trafficLevel === 'Medium' ? "Moderate flow with some slow-moving sections." : 
                  "Clear roads with minimal delays.",
      delayMinutes: trafficLevel === 'High' ? 15 : trafficLevel === 'Medium' ? 7 : 2
    },
    safetyScore: {
      score: safetyScoreValue,
      factors: isNight ? ["Active street lighting", "Patrolled areas"] : ["High visibility", "Active commercial zones"],
      riskLevel: safetyScoreValue > 7 ? "Low" : "Medium"
    },
    travelAdvisory: {
      type: isNight ? "Safety" : trafficLevel === 'High' ? "Traffic" : "General",
      severity: isNight ? "Medium" : trafficLevel === 'High' ? "High" : "Low",
      message: isNight ? `Night travel from ${input.source} requires extra caution in isolated stretches.` : 
                trafficLevel === 'High' ? `Heavy traffic detected on ${selectedRoute}. Expect delays.` : 
                "Standard travel conditions apply for this route."
    },
    aiExplanation: `At ${input.time}, the ${selectedRoute} offers the best balance. ${isNight ? 'Safety is the priority now, so we chose a route with 24/7 surveillance.' : 'We prioritized speed as traffic is currently manageable.'} The path from ${input.source} to ${input.destination} has been analyzed for current ${trafficLevel.toLowerCase()} traffic levels.`,
    safetyTips: safetyTips.slice(0, 6),
    incidents: [
      { type: 'Accident', location: `${input.source} Bypass`, severity: 'High', time: '12m ago' },
      { type: 'Roadwork', location: `${input.destination} Link`, severity: 'Medium', time: '45m ago' },
      { type: 'Congestion', location: `${input.source} Entry`, severity: 'Low', time: 'Just now' },
    ],
    sustainability: {
      carbonSavings: `${(Math.random() * 2 + 0.5).toFixed(1)} kg`,
      greenPoints: Math.floor(Math.random() * 20 + 10),
      optimizationInsight: "This route reduces fuel consumption by 12% compared to the highway alternative."
    }
  };

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("Gemini API key not found, using mock data.");
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate delay
    return mockData;
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze a travel route from "${input.source}" to "${input.destination}" at "${input.time}".
    Provide a detailed safety and traffic analysis.
    
    Contextual Inputs:
    - Route Type: ${input.routeType || 'Auto'}
    - Traffic Level: ${input.trafficLevel || 'Auto'}

    Consider factors like:
    - Time of day (e.g., night travel risks, rush hour).
    - Typical traffic patterns for these locations.
    - Safety considerations (well-lit areas, historical data, lighting).
    - Weather alerts if applicable.
    - Human-like advice for the traveler.

    IMPORTANT: Provide context-aware safety tips:
    - If it's night (current time is ${input.time}): focus on dark roads, isolation, and alertness.
    - If traffic is high (or specified as ${input.trafficLevel}): focus on congestion, patience, and avoiding the rush.
    - If the route involves highways (or specified as ${input.routeType}): focus on speed control and lane discipline.
    - If the route is urban (or specified as ${input.routeType}): focus on pedestrians and traffic signals.
    
    Return the analysis in JSON format.
    Include a 'travelAdvisory' if there are any specific warnings (Traffic, Weather, Safety, or General).
    Also include a list of 'incidents' that might affect the route.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bestRoute: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                distance: { type: Type.STRING },
                duration: { type: Type.STRING },
                description: { type: Type.STRING },
              },
              required: ["name", "distance", "duration", "description"],
            },
            trafficStatus: {
              type: Type.OBJECT,
              properties: {
                level: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                prediction: { type: Type.STRING },
                delayMinutes: { type: Type.NUMBER },
              },
              required: ["level", "prediction", "delayMinutes"],
            },
            safetyScore: {
              type: Type.OBJECT,
              properties: {
                score: { type: Type.NUMBER, description: "Safety score from 1 to 10" },
                factors: { type: Type.ARRAY, items: { type: Type.STRING } },
                riskLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
              },
              required: ["score", "factors", "riskLevel"],
            },
            travelAdvisory: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING, enum: ["Traffic", "Weather", "Safety", "General"] },
                severity: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] },
                message: { type: Type.STRING },
              },
              required: ["type", "severity", "message"],
            },
            aiExplanation: { type: Type.STRING },
            safetyTips: { type: Type.ARRAY, items: { type: Type.STRING } },
            incidents: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  location: { type: Type.STRING },
                  severity: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                  time: { type: Type.STRING },
                },
                required: ["type", "location", "severity", "time"],
              },
            },
            sustainability: {
              type: Type.OBJECT,
              properties: {
                carbonSavings: { type: Type.STRING },
                greenPoints: { type: Type.NUMBER },
                optimizationInsight: { type: Type.STRING },
              },
              required: ["carbonSavings", "greenPoints", "optimizationInsight"],
            },
          },
          required: ["bestRoute", "trafficStatus", "safetyScore", "travelAdvisory", "aiExplanation", "safetyTips", "sustainability"],
        },
      },
    });

    const text = response.text;
    return JSON.parse(text);
  } catch (e) {
    console.error("AI analysis failed, falling back to mock data", e);
    return mockData;
  }
}
