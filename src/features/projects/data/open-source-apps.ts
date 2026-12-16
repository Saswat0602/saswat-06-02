import type { ProjectData } from "../types";

export const spotifyMusicProject: ProjectData = {
  slug: "spotify-music-app",
  project_name: "Spotify-Music-App",
  code_link: "https://github.com/Saswat0602/spotify-clone",
  demo_link: "",
  role: "Fullstack Developer",
  status: "Open Source • GitHub",
  visibility: "public",
  description:
    "High-fidelity music streaming application with responsive dark UI, dynamic queue management, and Supabase integration.",
  long_description:
    "A production-grade music streaming web application built with Next.js, Redux, and Tailwind CSS. Implemented seamless track transitions, dynamic playlist queues, persistent song caching, and Supabase authentication and database storage.",
  image: "/projects/spotify-music-app.webp",
  category: "Full Stack",
  technologies: [
    "Next.js",
    "Redux",
    "Tailwind CSS",
    "Supabase",
    "TypeScript",
  ],
  metrics: "Open Source • Supabase Authentication • Responsive UI",
  architecture: [
    "Audio Playback Engine: Seamless track transitions and volume management",
    "Progressive Media Streaming: Progressive chunk buffering for instant track start",
    "Centralized Redux Store: Deterministic playback queue and state synchronization",
  ],
  highlights: [
    "Responsive mobile and desktop layouts engineered with Tailwind CSS",
    "Implemented user authentication and liked songs persistence in Supabase",
    "Smooth interactive playback bar with live progress seeking",
  ],
};

export const zoomCloneProject: ProjectData = {
  slug: "zoom-clone-app",
  project_name: "Zoom-Clone-App",
  code_link: "https://github.com/Saswat0602/zoom-clone",
  demo_link: "",
  role: "Fullstack & WebRTC Developer",
  status: "Open Source • GitHub",
  visibility: "public",
  description:
    "Real-time video conferencing platform with WebRTC peer-to-peer audio/video mesh, Socket.io signaling, instant in-meeting messaging, and screen sharing.",
  long_description:
    "Full-stack real-time video conferencing application developed with WebRTC, Socket.io, Node.js, and React. Handles peer-to-peer audio/video connections, multi-participant room routing, instant in-meeting messaging, and screen capture streaming.",
  image: "/projects/zoom-clone-app.webp",
  category: "Full Stack & WebRTC",
  technologies: [
    "WebRTC",
    "Socket.io",
    "Node.js",
    "React",
    "Express.js",
    "Tailwind CSS",
  ],
  metrics: "Open Source • WebRTC Audio & Video • Socket.io",
  architecture: [
    "WebRTC PeerConnection: Direct audio/video tracks between meeting peers",
    "Socket.io Signaling: Low-latency exchange of SDP offers, answers, and ICE candidates",
    "Screen Sharing Stream: Dynamic display media capture and track replacement",
  ],
  highlights: [
    "Real-time multi-peer WebRTC video rooms with Socket.io signaling",
    "Built-in chat sidebar with live broadcast messaging across participants",
    "Responsive grid layout dynamically resizing based on participant count",
  ],
};

