import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://smallbatchstudio.dev',
  base: '/personal-digital-security',
  integrations: [
    starlight({
      title: 'Personal Digital Security',
      description:
        'A plain-language, layered self-help guide to securing your personal accounts and devices.',
      head: [
        {
          tag: 'script',
          attrs: {
            async: true,
            src: 'https://www.googletagmanager.com/gtm.js?id=GTM-PG7VHF5H',
          },
        },
        {
          tag: 'script',
          content: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
        },
      ],
      editLink: {
        baseUrl:
          'https://github.com/smallbatchstudiodev/personal-digital-security/edit/main/',
      },
      customCss: ['./src/styles/custom.css'],
      components: {
        Footer: './src/components/Footer.astro',
      },
      sidebar: [
        {
          label: 'Welcome',
          items: [
            { label: 'Overview', slug: '' },
            { label: 'Legal Disclaimer', slug: 'disclaimer' },
          ],
        },
        {
          label: 'Layer 1: Essentials',
          items: [
            {
              label: '1. Start Here',
              slug: 'guides/start-here',
            },
            {
              label: '2. Authenticator App',
              slug: 'concepts/authenticator-apps',
            },
            {
              label: '3. Bitwarden (Password Vault)',
              slug: 'concepts/bitwarden',
            },
            { label: 'Google Account', slug: 'guides/google-account' },
            { label: 'Apple Account', slug: 'guides/apple-account' },
            { label: 'iPhone (iOS)', slug: 'guides/iphone' },
            { label: 'Android Phone', slug: 'guides/android' },
            { label: 'macOS Computer', slug: 'guides/macos' },
            { label: 'Windows Computer', slug: 'guides/windows' },
            {
              label: 'Printable Security Summary',
              slug: 'guides/security-summary',
            },
          ],
        },
        {
          label: 'Layer 2: Optional Hardening',
          items: [
            {
              label: 'Optional Hardening (By Platform)',
              slug: 'hardening',
              badge: { text: 'Optional', variant: 'note' },
            },
          ],
        },
        {
          label: 'Understand the Concepts',
          items: [
            {
              label: "Why Passwords Aren't Enough",
              slug: 'concepts/why-passwords-arent-enough',
            },
            { label: 'How Passkeys Work', slug: 'concepts/how-passkeys-work' },
            {
              label: 'Password Managers & Vaults',
              slug: 'concepts/password-vaults',
            },
            {
              label: 'Bitwarden Overview',
              link: '/concepts/bitwarden/',
            },
            {
              label: 'Two-Factor Auth (2FA) Ranked',
              slug: 'concepts/two-factor-auth',
            },
            {
              label: 'Authenticator Apps (Reference)',
              link: '/concepts/authenticator-apps/',
            },
            { label: 'Trusted External Resources', slug: 'concepts/resources' },
          ],
        },
      ],
    }),
  ],
});
