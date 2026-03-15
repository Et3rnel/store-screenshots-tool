export interface CompositionConfig {
  id: string;
  screenshot: string;
  title: string;
  subtitle?: string;
  background: string;
  textStyle: string;
}

export const COMPOSITIONS: CompositionConfig[] = [
  {
    id: "01-timer",
    screenshot: "/screenshots/raw/01-timer-active.png",
    title: "Track your time",
    subtitle: "effortlessly",
    background: "gradient-indigo",
    textStyle: "mono-sticker",
  },
  {
    id: "02-projects",
    screenshot: "/screenshots/raw/02-projects-list.png",
    title: "Organize all",
    subtitle: "your projects",
    background: "gradient-ocean",
    textStyle: "mono-sticker",
  },
  {
    id: "03-tasks",
    screenshot: "/screenshots/raw/03-project-tasks.png",
    title: "Break down",
    subtitle: "every project",
    background: "gradient-sunset",
    textStyle: "mono-sticker",
  },
  {
    id: "04-statistics",
    screenshot: "/screenshots/raw/04-statistics.png",
    title: "Visualize where",
    subtitle: "your time goes",
    background: "gradient-forest",
    textStyle: "mono-sticker",
  },
  {
    id: "05-calendar",
    screenshot: "/screenshots/raw/05-calendar.png",
    title: "See your week",
    subtitle: "at a glance",
    background: "mesh-aurora",
    textStyle: "mono-sticker",
  },
];
