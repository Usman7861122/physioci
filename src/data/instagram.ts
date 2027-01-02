// Instagram section on the home page.
//
// How the latest posts show up:
// 1. Make a free feed at https://behold.so (connect @physiosci_labs, choose "JSON feed").
// 2. Paste the feed link it gives you into `feedUrl` below (it looks like https://feeds.behold.so/XXXX).
// 3. Save and deploy. The section then shows the newest posts, and each one opens the real post on Instagram.
//
// While `feedUrl` is empty, the section shows the fallback tiles below. Each one opens the Instagram profile.

export const instagram = {
  handle: 'physiosci_labs',
  profileUrl: 'https://www.instagram.com/physiosci_labs/',
  feedUrl: '' as string,
  count: 6,
};

export const fallbackTiles = [
  { image: '/images/sidekick-main.webp', alt: 'GLP-1 Sidekick jar' },
  { image: '/images/skinsaver/ss-support.webp', alt: 'GLP-1 SkinSaver cream' },
  { image: '/images/natures-glp1/nat-gallery-2.webp', alt: 'Nature’s GLP-1 bottle with capsules' },
  { image: '/images/bundle/bundle-gallery-1.webp', alt: 'GLP-1 Sidekick and SkinSaver together' },
  { image: '/images/skinsaver/ss-gallery-2.webp', alt: 'GLP-1 SkinSaver pump bottle on a stone shelf' },
  { image: '/images/bundle/bundle-gallery-2.webp', alt: 'Physio/Sci Laboratories wellness products' },
];
