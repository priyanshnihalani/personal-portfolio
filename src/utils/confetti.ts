import confetti from 'canvas-confetti';

const GOOGLE_COLORS = ['#4285F4', '#EA4335', '#FBBC05', '#34A853'];

export const triggerDoodleConfetti = () => {
  try {
    // Left cannon
    confetti({
      particleCount: 40,
      angle: 60,
      spread: 55,
      origin: { x: 0.1, y: 0.7 },
      colors: GOOGLE_COLORS,
      ticks: 200,
      shapes: ['circle', 'square'],
      scalar: 1.1
    });

    // Right cannon
    confetti({
      particleCount: 40,
      angle: 120,
      spread: 55,
      origin: { x: 0.9, y: 0.7 },
      colors: GOOGLE_COLORS,
      ticks: 200,
      shapes: ['circle', 'square'],
      scalar: 1.1
    });
  } catch {
    // Fallback if canvas is not supported
  }
};

export const triggerBurstConfetti = (x = 0.5, y = 0.5) => {
  try {
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { x, y },
      colors: GOOGLE_COLORS,
      ticks: 150,
      scalar: 1.2
    });
  } catch {}
};
