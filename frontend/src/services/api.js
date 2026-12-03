
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

let mockTurn = 0;

const mockScenes = [
  {
    chapter: 1,
    title: "The Forgotten Gateway",
    scene: "The night sky fractures above the ancient kingdom of Eldoria. A mysterious purple portal appears before you, pulsing with an unfamiliar energy. An ancient voice whispers your name. Beyond the gateway lies a world that should not exist. You notice three possible paths forward.",
    choices: [
      "Enter the mysterious portal",
      "Investigate the ancient symbols",
      "Call out to the mysterious voice"
    ]
  },
  {
    chapter: 2,
    title: "Whispers of the Unknown",
    scene: "The portal closes behind you. Strange blue crystals illuminate a forgotten chamber. A shadow moves across the distant wall. You discover an ancient artifact glowing with violet energy. Something is watching your every move.",
    choices: [
      "Take the glowing artifact",
      "Follow the mysterious shadow",
      "Search the chamber for clues"
    ]
  },
  {
    chapter: 3,
    title: "The Hidden Truth",
    scene: "The artifact reveals a hidden memory. You learn that this world was once protected by an ancient guardian. Its power has been stolen, and darkness is spreading. A massive door opens before you, revealing the source of the corruption.",
    choices: [
      "Confront the darkness",
      "Search for the ancient guardian",
      "Use the artifact's power"
    ]
  },
  {
    chapter: 4,
    title: "The Final Choice",
    scene: "You reach the heart of the forgotten kingdom. The guardian stands before you, surrounded by fading light. You finally understand the truth: restoring this world requires a sacrifice. Your decisions have brought you here. Now the fate of Eldoria rests in your hands.",
    choices: [
      "Sacrifice the artifact to save Eldoria",
      "Take the guardian's power",
      "Find another way to save everyone"
    ]
  }
];

const mockEnding = {
  chapter: 5,
  title: "The Last Guardian",
  scene: "The kingdom of Eldoria is finally free. The ancient guardian bows before you as the violet skies return to their natural blue. Your journey becomes a legend, remembered across generations. You entered as an explorer and emerged as the guardian of a forgotten world.",
  choices: [],
  status: "ended",
  ending_title: "Guardian of Eldoria"
};

export async function startAdventure(genre, playerName) {
  mockTurn = 0;

  try {
    const response = await fetch(`${API_URL}/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        genre,
        player_name: playerName
      })
    });

    if (!response.ok) {
      throw new Error(`Backend error: ${response.status}`);
    }

    return { ...await response.json(), isMock: false };
  } catch (error) {
    console.warn("Backend unavailable. Starting mock adventure.", error);

    return {
      session_id: "mock-session",
      ...mockScenes[0],
      status: "ongoing",
      isMock: true
    };
  }
}

export async function submitChoice(sessionId, choice) {
  if (sessionId === "mock-session") {
    await new Promise(resolve => setTimeout(resolve, 1300));

    mockTurn++;

    if (mockTurn >= mockScenes.length) {
      return { ...mockEnding, isMock: true };
    }

    return {
      ...mockScenes[mockTurn],
      status: "ongoing",
      isMock: true
    };
  }

  const response = await fetch(`${API_URL}/action`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      session_id: sessionId,
      choice
    })
  });

  if (!response.ok) {
    throw new Error(`Backend error: ${response.status}`);
  }

  return { ...await response.json(), isMock: false };
}
