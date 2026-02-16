export interface GameTheme {
  id: string;
  gameName: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textMuted: string;
    border: string;
    chatBubbleUser: string;
    chatBubbleAI: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  particles: {
    type: string;
    color: string;
    count: number;
    speed: number;
    size: number;
  };
  background: {
    type: string;
    value: string;
    overlayOpacity: number;
  };
  ui: {
    borderRadius: string;
    buttonStyle: string;
    inputStyle: string;
    cardStyle: string;
    glowColor: string;
  };
  transitions: {
    type: string;
    duration: number;
  };
  metadata: {
    genre: string;
    tags: string[];
    wikiUrl: string;
  };
}
