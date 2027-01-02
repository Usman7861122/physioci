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
  count: 4,
};

export const fallbackTiles = [
  { image: '/images/sidekick-main.webp', alt: 'GLP-1 Sidekick jar', caption: 'GLP-1 Sidekick™. Daily nutritional support made for your GLP-1 journey.' },
  { image: '/images/skinsaver/ss-support.webp', alt: 'GLP-1 SkinSaver cream', caption: 'GLP-1 SkinSaver™. Skin support for your GLP-1 journey.' },
  { image: '/images/natures-glp1/nat-gallery-2.webp', alt: 'Nature’s GLP-1 bottle with capsules', caption: 'Nature’s GLP-1™. Metabolic support, naturally.' },
  { image: '/images/bundle/bundle-gallery-1.webp', alt: 'GLP-1 Sidekick and SkinSaver together', caption: 'Better together: GLP-1 Sidekick™ + GLP-1 SkinSaver™.' },
];
