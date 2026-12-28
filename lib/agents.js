// Configuration côté interface des agents (aucun secret ici).
export const DEFAULT_AGENT = "immo";
export const AGENT_KEY = "africa-invest-agent-selected";
export const STORAGE_KEY_PREFIX = "africa-invest-agent-conversations";

export const AGENTS = {
  immo: {
    id: "immo",
    name: "Africa Invest Immo",
    emoji: "🏠",
    primary: "#14274E",
    accent: "#E0A526",
    quickActions: [
      { label: "🏡 Campagne vente de terrains", prompt: "Prépare une campagne pour la vente de terrains et maisons." },
      { label: "🌍 Campagne diaspora", prompt: "Prépare une campagne pour l'accompagnement de la diaspora." },
      { label: "🏢 Idées de posts location", prompt: "Donne-moi 10 idées de publications pour la location d'appartements et de bureaux." },
      { label: "📅 Calendrier éditorial", prompt: "Fais-moi un calendrier de contenu pour les deux prochaines semaines." },
    ],
  },
  ait: {
    id: "ait",
    name: "Africa Invest Technologies",
    emoji: "💻",
    primary: "#1F4FBF",
    accent: "#E8912D",
    quickActions: [
      { label: "🌐 Campagne création de sites web", prompt: "Prépare une campagne pour le développement de sites web et plateformes numériques." },
      { label: "🤖 Idées de posts IA", prompt: "Donne-moi 10 idées de publications sur l'intelligence artificielle et l'automatisation des processus." },
      { label: "🛠️ Campagne maintenance et hébergement", prompt: "Prépare une campagne pour la maintenance informatique, l'hébergement et l'accompagnement." },
      { label: "📅 Calendrier éditorial", prompt: "Fais-moi un calendrier de contenu pour les deux prochaines semaines." },
    ],
  },
};
