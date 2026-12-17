export const site = {
  name: 'Boop',
  url: 'https://deumboop.com.br',
  email: 'contato@deumboop.com.br',
  description: 'Consultoria de gestão de marca e crescimento. Estratégia, conteúdo, sites e tecnologia para transformar a direção do negócio em execução.',
  instagram: 'https://www.instagram.com/boop.oficial_/',
  socialImage: '/assets/boop-og.jpg',
  people: [
    { name: 'Jabez Oliveira', jobTitle: 'Fundador e CEO', image: 'founder-jabez.webp', founder: true },
    { name: 'Renatha', jobTitle: 'Fundadora e CMO', image: 'founder-renatha.webp', founder: true },
    { name: 'Leonardo Beker', jobTitle: 'COO', image: 'team-leonardo.webp', founder: false },
  ],
};
export const pages = [
  { path: '/', file: 'index.html', title: 'Gestão de marca e crescimento | Boop', description: site.description, index: true },
  { path: '/cases/', file: 'cases/index.html', title: 'Cases | Boop', description: 'Sites, marcas e conteúdo feitos pela Boop: Nine Academia de Influência, Velmont, Bárbara Fonseca, Hertmann e Hapuck Scents.', index: true },
  { path: '/privacidade/', file: 'privacidade/index.html', title: 'Privacidade | Boop', description: 'Como funcionam o contato por e-mail, os conteúdos externos e a privacidade neste site da Boop.', index: true },
  { path: '/link/', file: 'link/index.html', title: 'Jabez Oliveira | Boop', description: 'Jabez Oliveira, fundador e CEO da Boop. Gestão de marca e crescimento: converse com a equipe pelo WhatsApp.', index: false },
  { path: '/link-na-bio/', file: 'link-na-bio/index.html', title: 'Link na bio que capta clientes | Boop', description: 'Link na bio feito pela Boop: a cara da sua marca, formulário antes do WhatsApp e a origem de cada contato. R$ 97, pagamento único.', index: true,
    image: { src: '/assets/link-na-bio/og-link-na-bio.jpg', width: 1200, height: 630, alt: 'Link na bio. R$ 97, pagamento único. Três celulares com páginas de link na bio.' } },
  { path: '/falacomorg/', file: 'falacomorg/index.html', title: 'Fala Comorg | Comunicação Organizacional UTFPR', description: 'Links da Fala Comorg, perfil oficial do curso de Comunicação Organizacional da UTFPR Curitiba: newsletter, notícias, o curso e contatos.', index: false,
    siteName: 'Fala Comorg', icon: { png: '/assets/falacomorg/icone-192.png', apple: '/assets/falacomorg/icone-180.png' },
    image: { src: '/assets/falacomorg/og.jpg', width: 1200, height: 630, alt: 'Fala Comorg, Comunicação Organizacional da UTFPR: a boca em retícula grita o nome do perfil.' } },
  { path: '/404.html', file: '404.html', title: 'Página não encontrada | Boop', description: 'Não encontramos esta página. Volte ao início ou converse com a Boop.', index: false },
];
