import { IconType } from "react-icons";

import {
  HiArrowUpRight,
  HiOutlineLink,
  HiArrowTopRightOnSquare,
  HiEnvelope,
  HiCalendarDays,
  HiArrowRight,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineDocument,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineRocketLaunch,
  HiPause,
  HiPlay,
  HiRss,
  HiOutlineExclamationTriangle,
} from "react-icons/hi2";

import {
  PiHouseDuotone,
  PiUserCircleDuotone,
  PiGridFourDuotone,
  PiBookBookmarkDuotone,
  PiImageDuotone,
} from "react-icons/pi";

import {
  SiJavascript,
  SiNextdotjs,
  SiFigma,
  SiSupabase,
  SiReact,
} from "react-icons/si";

import { FaDiscord, FaGithub, FaLinkedin, FaX, FaThreads, FaInstagram, FaXTwitter, FaFacebook, FaPinterest, FaWhatsapp, FaReddit, FaTelegram, } from "react-icons/fa6";

export const iconLibrary: Record<string, IconType> = {
  arrowUpRight: HiArrowUpRight,
  arrowRight: HiArrowRight,
  email: HiEnvelope,
  globe: HiOutlineGlobeAsiaAustralia,
  person: PiUserCircleDuotone,
  grid: PiGridFourDuotone,
  book: PiBookBookmarkDuotone,
  openLink: HiOutlineLink,
  link: HiOutlineLink,
  rss: HiRss,
  warning: HiOutlineExclamationTriangle,
  calendar: HiCalendarDays,
  home: PiHouseDuotone,
  gallery: PiImageDuotone,
  discord: FaDiscord,
  eye: HiOutlineEye,
  eyeOff: HiOutlineEyeSlash,
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaX,
  twitter: FaXTwitter,
  threads: FaThreads,
  arrowUpRightFromSquare: HiArrowTopRightOnSquare,
  document: HiOutlineDocument,
  rocket: HiOutlineRocketLaunch,
  pause: HiPause,
  play: HiPlay,
  javascript: SiJavascript,
  nextjs: SiNextdotjs,
  supabase: SiSupabase,
  figma: SiFigma,
  facebook: FaFacebook,
  pinterest: FaPinterest,
  whatsapp: FaWhatsapp,
  reddit: FaReddit,
  telegram: FaTelegram,
  instagram: FaInstagram,
  react: SiReact,
  tanstack: SiReact,
  tailwindcss: require("react-icons/si").SiTailwindcss,  // dynamic import to avoid tree shaking issues
  django: require("react-icons/si").SiDjango,  // dynamic import to avoid tree shaking issues
  postgresql: require("react-icons/si").SiPostgresql,  // dynamic import to avoid tree shaking issues
  docker: require("react-icons/si").SiDocker,  // dynamic import to avoid tree shaking issues
  swift: require("react-icons/si").SiSwift,  // dynamic import to avoid tree shaking issues
  claude: require("react-icons/si").SiClaude,  // dynamic import to avoid tree shaking issues
  openai: require("react-icons/si").SiOpenai,  // dynamic import to avoid tree shaking issues
  tailscale: require("react-icons/si").SiTailscale,  // dynamic import to avoid tree shaking issues
  cloudflare: require("react-icons/si").SiCloudflare,  // dynamic import to avoid tree shaking issues
  shield: require("react-icons/hi2").HiOutlineShieldCheck,  // dynamic import to avoid tree shaking issues
  lock: require("react-icons/hi2").HiOutlineLockClosed,  // dynamic import to avoid tree shaking issues
};

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;
