import {
  SiGithub,
  SiLeetcode,
  SiCodeforces,
} from 'react-icons/si';
import { FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { LuMail } from 'react-icons/lu';
import { profile } from './profile';

/**
 * Replace the placeholder URLs below with your real profile links.
 * Any entry can be removed or reordered as needed.
 */
export const socials = [
  {
    name: 'GitHub',
    href: 'https://github.com/nakul9565',
    icon: SiGithub,
    external: true,
  },
  {
    name: 'LeetCode',
    href: 'https://leetcode.com/u/nakul_0152',
    icon: SiLeetcode,
    external: true,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nakulgupta0152/',
    icon: FaLinkedinIn,
    external: true,
  },
  {
    name: 'Codeforces',
    href: 'https://codeforces.com/profile/nakuL',
    icon: SiCodeforces,
    external: true,
  },
  {
    name: 'X',
    href: 'https://x.com/naks9565',
    icon: FaXTwitter,
    external: true,
  },
  {
    name: 'Email',
    href: `mailto:${profile.email}`,
    icon: LuMail,
    external: false,
  },
];

