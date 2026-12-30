// Blog posts for Physio/Sci Laboratories.
// Wording rule: these are dietary supplements and cosmetic products. Use "supports" wording.
// Never say a product treats, cures, prevents or reverses a disease or medical condition.
// Photos are from Unsplash (free under the Unsplash License). Credit is shown on each post.

export type Block = { h: string; p?: string[]; ul?: string[]; p2?: string[] };
export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  excerpt: string;
  date: string; // ISO date
  readMinutes: number;
  category: 'GLP-1 SkinSaver' | 'GLP-1 Sidekick' | 'Nature’s GLP-1';
  product: { name: string; href: string; blurb: string };
  image: string;
  imageAlt: string;
  credit: { name: string; handle: string };
  keywords: string[];
  intro: string;
  takeaways: string[];
  sections: Block[];
  faqs: { q: string; a: string }[];
  sources: { title: string; url: string }[];
};

const SKINSAVER = { name: 'GLP-1 SkinSaver™', href: '/product/glp-1-skinsaver' };
const SIDEKICK = { name: 'GLP-1 Sidekick™', href: '/product/glp-1-sidekick' };
const NATURES = { name: 'Nature’s GLP-1™', href: '/product/natures-glp-1' };

export const posts: Post[] = [
  // 1 ---------------------------------------------------------------
  {
    slug: 'ozempic-face-causes-and-skin-support',
    title: 'Ozempic Face: What Causes It and How to Support Your Skin',
    metaTitle: 'Ozempic Face: Causes and How to Support Your Skin',
    description:
      'What “Ozempic face” really is, why rapid weight loss changes the face, and simple ways to support skin hydration and firmness-looking skin during GLP-1 weight loss.',
    excerpt: 'It is not the drug itself. It is fast weight loss. Here is why your face can change, and what may help your skin look its best.',
    date: '2026-12-30',
    readMinutes: 6,
    category: 'GLP-1 SkinSaver',
    product: { ...SKINSAVER, blurb: 'An exosome cream with GHK-Cu peptide and multi-weight hyaluronic acid, made to support hydration, firmness and overall skin appearance.' },
    image: '/images/blog/ozempic-face.webp',
    imageAlt: 'Smiling woman holding her hand to her face',
    credit: { name: 'Look Studio', handle: 'lookphoto' },
    keywords: ['ozempic face', 'GLP-1 skin care', 'facial volume loss weight loss', 'skin care on semaglutide', 'mounjaro face'],
    intro:
      '“Ozempic face” is a social media nickname, not a medical diagnosis. It describes a face that can look thinner, more hollow or older after fast weight loss. Here is what is behind it, and what you can do to support your skin while you lose weight.',
    takeaways: [
      'Doctors say the face changes come from rapid weight loss, not from a direct effect of the medicine on your face.',
      'Losing facial fat, plus less skin elasticity, can make cheeks look hollow and lines look deeper.',
      'Slower weight loss, enough protein, daily sun protection and good hydration can all support your skin.',
      'A cream can support how skin looks and feels. It cannot replace lost facial volume.',
    ],
    sections: [
      {
        h: 'What is “Ozempic face”?',
        p: [
          'The term was popular on social media after a dermatologist used it to describe patients who lost weight quickly on semaglutide. Cleveland Clinic describes it as gauntness, sunken cheeks, new wrinkles and looser skin on the face and neck.',
          'It is not a formal diagnosis. The same face changes can happen after bariatric surgery or any very fast weight loss, and they can happen with other GLP-1 medicines too, such as tirzepatide (Mounjaro, Zepbound).',
        ],
      },
      {
        h: 'Why does the face change?',
        p: ['Experts point to the speed of weight loss more than to any one drug. Three things often work together:'],
        ul: [
          'Facial fat shrinks. The face has small fat pads in the cheeks, around the eyes and in the lips. When body fat falls, these can shrink too, and cheeks and eyes can look more hollow.',
          'Skin has less time to adjust. When weight comes off quickly, skin has less time to tighten. This may add to a sagging look.',
          'Age plays a part. We all lose some facial fat as we get older. Fast weight loss can make these changes show up sooner.',
        ],
      },
      {
        h: 'Simple ways to support your skin',
        p: ['None of these will stop face changes for everyone. They are practical habits that support how your skin looks and feels while you lose weight:'],
        ul: [
          'Talk to your prescriber about pace. Some doctors start with a lower dose and increase slowly, so weight comes off more gradually.',
          'Eat enough protein. Skin, hair and muscle all need protein. Appetite can drop on a GLP-1, so plan it on purpose.',
          'Drink water through the day. Dry skin makes lines look sharper.',
          'Use sunscreen every day. Sun damage breaks down collagen, and thinner skin shows it more.',
          'Moisturise morning and night. Look for hydrating ingredients such as hyaluronic acid.',
          'Add strength training. It supports your muscle and your overall shape while you lose fat.',
        ],
      },
      {
        h: 'What a skincare cream can and cannot do',
        p: [
          'Be clear about this one. A cosmetic cream works on the surface of the skin. It can help support hydration, a smoother feel and the look of firmness. It cannot refill fat pads in the cheeks.',
          'If volume loss in your face bothers you, a board-certified dermatologist or plastic surgeon can explain in-office options, such as dermal fillers. That is a conversation between you and your provider.',
        ],
      },
      {
        h: 'Where GLP-1 SkinSaver fits',
        p: [
          'GLP-1 SkinSaver™ is an Exosome Regeneration Cream made for people on a GLP-1 journey. It combines 20 trillion PRP-derived exosomes, GHK-Cu peptide and multi-weight hyaluronic acid. It is designed to support hydration, firmness, elasticity and overall skin appearance.',
          'Think of it as one part of a routine that also includes protein, water, sunscreen and a sensible pace of weight loss.',
        ],
      },
    ],
    faqs: [
      { q: 'Does Ozempic itself change my face?', a: 'Doctors quoted by Henry Ford Health and Cleveland Clinic say there is no evidence that the medicine changes your face directly. The changes follow rapid weight loss, which can happen with many methods.' },
      { q: 'Can my face go back to how it was?', a: 'It depends on your age, your skin and how much weight you lose. Some people see little change. Ask a dermatologist what to expect for you.' },
      { q: 'When should I talk to a professional?', a: 'If face changes upset you, or you are losing weight very fast, speak with your prescriber or a dermatologist early on rather than after the weight is gone.' },
    ],
    sources: [
      { title: 'Cleveland Clinic: “Ozempic Face”', url: 'https://health.clevelandclinic.org/ozempic-face' },
      { title: 'Henry Ford Health: Ozempic Face', url: 'https://www.henryford.com/blog/2026/09/ozempic-face' },
      { title: 'American Society of Plastic Surgeons: Ozempic face', url: 'https://www.plasticsurgery.org/news/articles/how-plastic-surgery-can-address-ozempic-face' },
      { title: 'WebMD: What is Ozempic face?', url: 'https://www.webmd.com/obesity/what-is-ozempic-face' },
    ],
  },

  // 2 ---------------------------------------------------------------
  {
    slug: 'loose-skin-after-glp-1-weight-loss-what-helps',
    title: 'Loose Skin After GLP-1 Weight Loss: What Actually Helps',
    metaTitle: 'Loose Skin After GLP-1 Weight Loss: What Helps',
    description:
      'Honest guide to loose skin after GLP-1 weight loss: why it happens, which habits support skin firmness, and when to see a professional.',
    excerpt: 'Skin does not always keep up with fast weight loss. Here is what is in your control, what is not, and where to get help.',
    date: '2026-12-30',
    readMinutes: 6,
    category: 'GLP-1 SkinSaver',
    product: { ...SKINSAVER, blurb: 'A cream with exosomes, GHK-Cu peptide and hyaluronic acid, designed to support skin hydration, firmness and elasticity.' },
    image: '/images/blog/loose-skin.webp',
    imageAlt: 'Jar of white skin cream resting on a smooth rock',
    credit: { name: 'Eveling Salazar', handle: 'eve__3d' },
    keywords: ['loose skin after weight loss', 'GLP-1 loose skin', 'sagging skin semaglutide', 'skin firmness after weight loss', 'Ozempic body'],
    intro:
      'Weight loss on a GLP-1 can feel great. Then you notice your skin looks looser than you hoped. This is common after any large weight loss. Here is a clear, honest look at what helps and what does not.',
    takeaways: [
      'Loose skin follows how much weight you lose, how fast, and your age, genetics and sun history.',
      'No cream or supplement can tighten a large amount of excess skin.',
      'Good habits can support skin hydration, firmness and the look of your skin.',
      'For a lot of excess skin, a surgeon is the person to ask.',
    ],
    sections: [
      {
        h: 'Why skin can look loose',
        p: [
          'Skin stretches when the body gains weight and can partly shrink back when weight comes off. When the loss is large or fast, the skin may not fully tighten. Doctors often describe the same thing after bariatric surgery or major lifestyle change.',
          'National Geographic notes this is not unique to any one drug. It is a result of losing a lot of weight, and the more you lose and the faster, the more likely it shows.',
        ],
      },
      {
        h: 'What is in your control',
        ul: [
          'Pace. Ask your prescriber about a steady rate of loss. A slower pace gives skin more time to adapt.',
          'Protein. Skin is made of protein, and so is the muscle underneath it. Do not let appetite changes leave you short.',
          'Strength training. Building or keeping muscle can improve how the body looks as fat comes off, because muscle fills out the shape beneath the skin.',
          'Hydration. Water and a good moisturiser support the skin barrier.',
          'Sun protection. UV damage breaks down collagen over time. Daily SPF is one of the most useful skin habits.',
          'No smoking. Smoking is linked to faster skin ageing.',
        ],
      },
      {
        h: 'What about collagen and creams?',
        p: [
          'Collagen peptides and hyaluronic acid are popular in this space. Early research suggests they may support skin hydration and the look of elasticity, but studies are still small and results vary person to person.',
          'Topical creams can support how skin feels and looks on the surface. They are best seen as a helpful part of a routine, not as a way to remove loose skin.',
        ],
      },
      {
        h: 'When to talk to a surgeon',
        p: [
          'If you have a large amount of loose skin that affects comfort, hygiene, exercise or confidence, ask a board-certified plastic surgeon about body contouring. Many surgeons suggest waiting until your weight has been stable for some time before surgery. Your own surgeon will advise you.',
        ],
      },
      {
        h: 'Where GLP-1 SkinSaver fits',
        p: [
          'GLP-1 SkinSaver™ is made to support hydration, firmness, elasticity and overall skin appearance. It uses PRP-derived exosomes, GHK-Cu peptide and multi-weight hyaluronic acid.',
          'Use it daily as part of your routine, along with protein, water, strength training and sunscreen.',
        ],
      },
    ],
    faqs: [
      { q: 'Will my skin tighten up on its own?', a: 'Some people see their skin tighten over months after weight stabilises. Younger skin and smaller losses usually do better. It varies a lot.' },
      { q: 'Can a cream remove loose skin?', a: 'No. A cream can support hydration and the look of the skin surface. It cannot remove excess skin.' },
      { q: 'Is loose skin only a GLP-1 problem?', a: 'No. It can follow any large weight loss, including diet and exercise, or bariatric surgery.' },
    ],
    sources: [
      { title: 'National Geographic: consequences of rapid fat loss', url: 'https://www.nationalgeographic.com/premium/article/consequences-rapid-fat-loss-ozempic-face' },
      { title: 'Healthline: Ozempic face and sagging skin', url: 'https://healthline.com/health/ozempic-face' },
      { title: 'Cleveland Clinic: “Ozempic Face”', url: 'https://health.clevelandclinic.org/ozempic-face' },
    ],
  },

  // 3 ---------------------------------------------------------------
  {
    slug: 'ghk-cu-copper-peptides-and-exosomes-in-skincare',
    title: 'GHK-Cu Copper Peptides and Exosomes: What They Do in Anti-Aging Creams',
    metaTitle: 'GHK-Cu Copper Peptides and Exosomes in Skincare',
    description:
      'A plain-English guide to GHK-Cu copper peptides and exosomes in skincare: what they are, what early research says, and how to read the claims.',
    excerpt: 'Two buzzwords on many jars. What they are, what early studies show, and what to look for on the label.',
    date: '2026-12-30',
    readMinutes: 6,
    category: 'GLP-1 SkinSaver',
    product: { ...SKINSAVER, blurb: 'Contains PRP-derived exosomes, GHK-Cu peptide and multi-weight hyaluronic acid.' },
    image: '/images/blog/ghk-cu-exosomes.webp',
    imageAlt: 'Jar of white cream floating above a rock',
    credit: { name: 'Eveling Salazar', handle: 'eve__3d' },
    keywords: ['GHK-Cu', 'copper peptides skincare', 'exosome cream', 'exosomes in skincare', 'GHK-Cu benefits for skin'],
    intro:
      'GHK-Cu and exosomes are two of the most talked-about skincare ingredients right now. This is a plain guide to what they are, what early studies suggest, and how to think about the claims you see on jars.',
    takeaways: [
      'GHK-Cu is a small peptide that binds copper. It occurs naturally in the body.',
      'Lab studies suggest it can signal skin cells that make collagen. Human studies are fewer and smaller.',
      'Exosomes are tiny packages cells use to send signals. Early topical research looks promising but is limited.',
      'Cosmetic creams support skin appearance. They are not medicines.',
    ],
    sections: [
      {
        h: 'What is GHK-Cu?',
        p: [
          'GHK-Cu stands for glycyl-L-histidyl-L-lysine bound to copper. It is made of three amino acids: glycine, histidine and lysine. It was first identified in human blood plasma and is found naturally in the body. Levels are reported to fall as we age.',
          'In skincare, it is made in a lab for consistency and added to serums and creams. It is often called a “copper peptide”.',
        ],
      },
      {
        h: 'What does the research say about GHK-Cu?',
        p: [
          'In lab tests on skin cells, GHK-Cu has been linked with signals that support collagen and other structural proteins. One 2023 cell and ex-vivo skin study found that GHK-Cu combined with hyaluronic acid raised collagen IV production more than expected, at a ratio of 1 part GHK-Cu to 9 parts low-molecular-weight hyaluronic acid.',
          'This is early evidence. Lab and ex-vivo results do not always carry over to real faces, and larger human trials are still needed.',
        ],
      },
      {
        h: 'What are exosomes?',
        p: [
          'Exosomes are very small bubbles that cells release to carry messages to other cells. They can be collected from different cell sources. In skincare they are used in creams and serums, and sometimes after in-office procedures.',
          'A published review of topical exosomes and peptides in skin rejuvenation looked at nine exosome studies. It reported that topical exosomes were linked with more collagen deposition, faster wound healing and better overall cosmetic results. The authors rated the level of evidence as 3, which is modest.',
        ],
      },
      {
        h: 'How to read the claims on a label',
        ul: [
          'Look for “supports” wording. Be careful with any cream that says it repairs, heals or reverses.',
          'Ask where the exosomes come from and how the maker tests them.',
          'Check for amounts, not just names. A long ingredient list tells you little without amounts.',
          'Patch test first. Try a small area for a few days before using it on your whole face.',
          'Be patient. Skincare changes take weeks, and results vary.',
        ],
      },
      {
        h: 'Where GLP-1 SkinSaver fits',
        p: [
          'GLP-1 SkinSaver™ combines 20 trillion PRP-derived exosomes with GHK-Cu peptide, part of its RejuvaSphere™ BioComplex, and multi-weight hyaluronic acid. It is designed to support hydration, firmness, elasticity and overall skin appearance.',
        ],
      },
    ],
    faqs: [
      { q: 'Is GHK-Cu safe for all skin types?', a: 'Most people tolerate copper peptides well, but skin can react to any new product. Patch test, and stop if you get irritation. Ask a dermatologist if you have sensitive skin or a skin condition.' },
      { q: 'Are exosome creams proven?', a: 'Early studies are encouraging, but the evidence is still limited. Be wary of big promises.' },
      { q: 'How long until I see a difference?', a: 'Skin renews slowly. Give any new routine at least several weeks, used consistently.' },
    ],
    sources: [
      { title: 'Topical exosomes and peptides for skin rejuvenation (review, PMC)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11023079/' },
      { title: 'Synergy of GHK-Cu and hyaluronic acid on collagen IV (J Cosmet Dermatol, PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/37062921/' },
      { title: 'Dermalogica: Copper peptides and GHK-Cu', url: 'https://www.dermalogica.com/blogs/living-skin/copper-peptides-ghk-cu' },
      { title: 'NewBeauty: Copper peptides in skin care', url: 'https://www.newbeauty.com/view/copper-peptides-in-skin-care' },
    ],
  },

  // 4 ---------------------------------------------------------------
  {
    slug: 'best-supplements-to-take-on-ozempic-or-mounjaro',
    title: 'Best Supplements to Take on Ozempic or Mounjaro',
    metaTitle: 'Best Supplements on Ozempic or Mounjaro: A Practical Guide',
    description:
      'Which supplements people consider on Ozempic or Mounjaro, why eating less can leave gaps, and how to choose with your healthcare provider.',
    excerpt: 'You eat less on a GLP-1, so every bite counts. Here are the nutrients worth a conversation with your provider.',
    date: '2026-12-30',
    readMinutes: 7,
    category: 'GLP-1 Sidekick',
    product: { ...SIDEKICK, blurb: 'An all-in-one daily powder with amino acids, collagen, electrolytes, vitamins, digestive support and ginger plus peppermint.' },
    image: '/images/blog/supplements.webp',
    imageAlt: 'Beige capsules spilled from a white bottle next to pine needles',
    credit: { name: 'Supliful - Supplements On Demand', handle: 'supliful' },
    keywords: ['supplements for ozempic', 'supplements for mounjaro', 'GLP-1 supplements', 'vitamins on semaglutide', 'what to take on tirzepatide'],
    intro:
      'GLP-1 medicines lower appetite, so many people eat much less. That can leave small gaps in protein, vitamins and minerals. A supplement is not a replacement for food, but some people use one to help fill gaps. Here is a practical guide to what to ask about.',
    takeaways: [
      'Food comes first. Supplements are there to support a good diet, not replace it.',
      'Protein, electrolytes, vitamin D, B vitamins, fibre and a daily multivitamin are common topics to raise with your provider.',
      'Your own blood tests are the best guide to what you really need.',
      'More is not better. Tell your provider and pharmacist everything you take.',
    ],
    sections: [
      {
        h: 'Why eating less can leave gaps',
        p: [
          'GLP-1 medicines slow how fast the stomach empties and lower hunger. That helps weight loss. It also means less food, and so fewer nutrients, on your plate. Appetite can feel very low in the first weeks and after each dose increase.',
        ],
      },
      {
        h: 'Nutrients people commonly ask about',
        ul: [
          'Protein and amino acids. Protein supports muscle and recovery during weight loss. If you struggle to reach your target from food, ask your provider or a dietitian about powders.',
          'Electrolytes: sodium, potassium and magnesium. Less food and drink can mean fewer electrolytes. They support hydration and normal muscle and nerve function.',
          'Vitamin D and B vitamins. Vitamin D is a common nutrient to check. B vitamins play a part in normal energy metabolism.',
          'Calcium and magnesium. These support bone and muscle health.',
          'Fibre or prebiotics. Slower digestion can lead to constipation. Fibre and fluids may support regularity.',
          'Zinc, iron and other minerals. These matter for hair, skin and energy. Test first before taking extra iron.',
        ],
      },
      {
        h: 'A smart way to choose',
        ul: [
          'Ask for blood tests. Vitamin D, B12, iron, ferritin and zinc are common checks.',
          'Check the label. Look for clear amounts per serving and third-party testing.',
          'Avoid mega-doses. High doses of some vitamins and minerals can cause harm.',
          'Introduce one new product at a time. If your stomach is upset, you will know what caused it.',
          'Tell your provider. Some supplements can interact with medicines.',
        ],
      },
      {
        h: 'Supplements are not a shortcut',
        p: [
          'No powder or capsule replaces regular meals, protein, movement and sleep. Supplements support a good routine. They do not do the routine for you.',
        ],
      },
      {
        h: 'Where GLP-1 Sidekick fits',
        p: [
          'GLP-1 Sidekick™ is a daily powder made to support people on GLP-1 therapy in one scoop. It includes a 10,000 mg essential amino acid complex with HMB, collagen peptides and hyaluronic acid, electrolytes, B-complex and other vitamins and minerals, digestive enzymes with prebiotic fibre, and ginger plus peppermint.',
          'Check with your healthcare provider before you add it, especially if you take other medicines.',
        ],
      },
    ],
    faqs: [
      { q: 'Do I need supplements on Ozempic or Mounjaro?', a: 'Not everyone does. It depends on your diet, your blood tests and your provider’s advice.' },
      { q: 'Can I take supplements the same day as my injection?', a: 'Usually yes, but ask your provider or pharmacist about timing for your own medicines.' },
      { q: 'What is the most important nutrient to watch?', a: 'Many dietitians put protein first, since it supports muscle while you lose weight. See our protein guide for a simple plan.' },
    ],
    sources: [
      { title: 'UVA Health: GLP-1 and hair loss, nutrients that matter', url: 'https://www.uvahealth.com/healthy-balance/glp-1-hair-loss' },
      { title: 'Cleveland Clinic: how to manage GLP-1 side effects', url: 'https://health.clevelandclinic.org/how-to-manage-glp-1-side-effects' },
      { title: 'Healthline: protein and muscle loss on weight loss drugs', url: 'https://www.healthline.com/health-news/protein-muscle-loss-weight-loss-drugs' },
    ],
  },

  // 5 ---------------------------------------------------------------
  {
    slug: 'how-much-protein-on-a-glp-1-a-simple-daily-plan',
    title: 'How Much Protein Do You Need on a GLP-1? A Simple Daily Plan',
    metaTitle: 'How Much Protein on a GLP-1? A Simple Daily Plan',
    description:
      'A practical protein plan for people on a GLP-1: common daily targets, high-protein food examples with grams, and tips for low-appetite days.',
    excerpt: 'Numbers, meals and shortcuts for hitting your protein when you are not hungry.',
    date: '2026-12-30',
    readMinutes: 6,
    category: 'GLP-1 Sidekick',
    product: { ...SIDEKICK, blurb: 'Includes a 10,000 mg essential amino acid complex with HMB to support lean muscle.' },
    image: '/images/blog/protein.webp',
    imageAlt: 'Plate of omelette with smoked salmon and greens on a table',
    credit: { name: 'Monika Grabkowska', handle: 'moniqa' },
    keywords: ['how much protein on ozempic', 'protein on GLP-1', 'protein intake semaglutide', 'high protein foods weight loss', 'protein target tirzepatide'],
    intro:
      'This guide is the practical side of protein. You can read why muscle loss happens in our earlier article. Here we focus on numbers, food and easy habits for days when you are not hungry.',
    takeaways: [
      'A commonly quoted target for adults losing weight on a GLP-1 is about 80 to 120 grams of protein a day.',
      'Another simple rule is at least 1 gram per kilogram of body weight, and some people go higher.',
      'Spread protein over the day and eat it first at meals.',
      'Pair protein with resistance exercise for the best support for muscle.',
    ],
    sections: [
      {
        h: 'The numbers',
        p: [
          'Several health sites quote 80 to 120 grams of protein a day for adults who are actively losing weight on a GLP-1. GoodRx notes this range appears in a 2025 joint advisory from the American Society for Nutrition. Weight Watchers suggests a baseline of at least 1 gram per kilogram of body weight.',
          'Your best number depends on your size, age, activity and health. Ask your provider or a registered dietitian. If you have kidney disease, ask before raising protein.',
        ],
      },
      {
        h: 'Why it matters on a GLP-1',
        p: [
          'Some of the weight lost on GLP-1 medicines is lean mass. One review reports that roughly a quarter of weight lost may come from lean tissue. Researchers say no trial has directly tested whether extra protein stops this on a GLP-1, but it fits with decades of weight loss research that links higher protein and exercise with better muscle retention.',
        ],
      },
      {
        h: 'Protein in everyday foods',
        p: ['Approximate amounts, from GoodRx’s food list:'],
        ul: [
          'Salmon, 100 g: about 20 g',
          'Greek yogurt, nonfat, one container: about 16 g',
          'Cottage cheese, 100 g: about 12 g',
          'Eggs, 2 large: about 12 g',
          'Lentils, cooked, 1 cup: about 18 g',
          'Edamame, 1 cup: about 19 g',
          'Whey protein powder, 2 scoops: about 30 g',
        ],
      },
      {
        h: 'Tips for low-appetite days',
        ul: [
          'Eat the protein first. Take a few bites of protein before anything else on the plate.',
          'Go small and often. Four or five small meals can feel easier than three big ones.',
          'Choose soft, easy foods. Yogurt, cottage cheese, eggs, fish and soups go down easily.',
          'Drink some of it. A shake or protein-rich smoothie can help when solid food is hard.',
          'Keep it simple. Plan two or three go-to meals so you do not have to think.',
          'Lift something. Resistance training two or three times a week supports muscle.',
        ],
      },
      {
        h: 'Where GLP-1 Sidekick fits',
        p: [
          'GLP-1 Sidekick™ includes a 10,000 mg essential amino acid complex with HMB, designed to support lean muscle and metabolic rate during weight loss. It is a support for your meals, not a replacement for whole food protein.',
        ],
      },
    ],
    faqs: [
      { q: 'Is 100 grams of protein too much?', a: 'For most healthy adults it is within common guidance. People with kidney disease should ask their provider first.' },
      { q: 'Does protein powder count?', a: 'Yes. Protein from powders counts towards your total, though whole foods bring other nutrients too.' },
      { q: 'What if I cannot reach my target?', a: 'Aim for steady progress. Even a small increase helps. A dietitian can help build a plan.' },
    ],
    sources: [
      { title: 'GoodRx: protein on a GLP-1', url: 'https://www.goodrx.com/classes/glp-1-agonists/glp-1-protein' },
      { title: 'Weight Watchers: protein on GLP-1 medicines', url: 'https://www.weightwatchers.com/nz/blog/glp1-protein-exp' },
      { title: 'Healthline: protein and muscle loss on weight loss drugs', url: 'https://www.healthline.com/health-news/protein-muscle-loss-weight-loss-drugs' },
      { title: 'mindbodygreen: muscle health and GLP-1 users', url: 'https://www.mindbodygreen.com/articles/muscle-health-connection-glp-1-users-should-know-about' },
      { title: 'Tinsley and Heymsfield: body composition principles with GLP-1 RA (PMC)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11450469/' },
    ],
  },

  // 6 ---------------------------------------------------------------
  {
    slug: 'nausea-on-semaglutide-or-tirzepatide-ginger-peppermint-and-more',
    title: 'Nausea on Semaglutide or Tirzepatide: Ginger, Peppermint and Other Relief',
    metaTitle: 'Nausea on Semaglutide or Tirzepatide: Ginger, Peppermint Tips',
    description:
      'Why GLP-1 medicines can cause nausea, and gentle, practical ways to feel better: ginger, peppermint, small meals and when to call your doctor.',
    excerpt: 'Nausea is the most common complaint. These small changes help many people feel better.',
    date: '2026-12-30',
    readMinutes: 6,
    category: 'GLP-1 Sidekick',
    product: { ...SIDEKICK, blurb: 'Includes 280 mg of ginger and peppermint, plus digestive enzymes and prebiotic fibre.' },
    image: '/images/blog/nausea.webp',
    imageAlt: 'Glass cup of ginger and lemon tea on a wooden table',
    credit: { name: 'Kelly Sikkema', handle: 'kellysikkema' },
    keywords: ['semaglutide nausea', 'tirzepatide nausea', 'ozempic nausea relief', 'ginger for GLP-1 nausea', 'peppermint tea nausea'],
    intro:
      'Nausea is one of the most common side effects of GLP-1 medicines. It often eases with time, and a few simple habits can make it easier. Here is what people try, and when it is time to call your doctor.',
    takeaways: [
      'These medicines slow digestion, which is a likely reason for nausea.',
      'Smaller meals, less greasy food and cold, clear drinks help many people.',
      'Ginger and peppermint are gentle options, though they have not been studied specifically for GLP-1 nausea.',
      'Call your provider if you cannot keep fluids down, or if pain is severe.',
    ],
    sections: [
      {
        h: 'Why it happens',
        p: [
          'It is not fully clear why these medicines cause nausea, but slower movement of food through the stomach is a leading idea. In Zepbound clinical trials, about 25 to 28 percent of people reported nausea. It tends to show up when you start or raise a dose, and often settles with time.',
        ],
      },
      {
        h: 'Eating habits that may help',
        ul: [
          'Eat smaller meals, more often. A very full stomach can make nausea worse.',
          'Go easy on fat. Fried, greasy and very sugary foods are common triggers.',
          'Choose plain foods. Crackers, toast, rice, bananas, applesauce and soup are gentle.',
          'Stop when you feel full. Eating past that point can bring nausea on fast.',
          'Do not lie down right after eating. A short walk can help digestion.',
          'Sip fluids through the day. Cold, clear drinks and ice water are often easier than warm or sweet ones.',
        ],
      },
      {
        h: 'Ginger and peppermint',
        p: [
          'Cleveland Clinic suggests ginger or peppermint tea may help ease an upset stomach, and advises skipping sweeteners. Ginger in tea, chews or capsules is a popular choice. Ginger has been studied for nausea in pregnancy and after chemotherapy, but it has not been studied specifically for GLP-1 nausea.',
          'Peppermint can relax stomach muscles and may help when you also feel bloated. One caution: peppermint can relax the valve between the stomach and the oesophagus, so it can make heartburn worse if you are reflux-prone.',
          'Tip: some people find flat ginger tea easier than fizzy ginger ale, since carbonation and sugar can make things worse.',
        ],
      },
      {
        h: 'When to call your healthcare provider',
        ul: [
          'You cannot keep fluids down, or you are vomiting repeatedly.',
          'You have severe stomach pain, especially if it spreads to your back.',
          'You see signs of dehydration, such as very dark urine, dizziness or a dry mouth.',
          'Your eyes or skin turn yellow, or you have a fever.',
        ],
      },
      {
        h: 'Where GLP-1 Sidekick fits',
        p: [
          'GLP-1 Sidekick™ contains 280 mg of ginger and peppermint, plus protease, lactase, amylase, bromelain and prebiotic inulin fibre. Together these are designed to support digestive comfort. Introduce it slowly, and check with your provider if you take other medicines.',
        ],
      },
    ],
    faqs: [
      { q: 'How long does GLP-1 nausea last?', a: 'For many people it eases within days or weeks, and often returns briefly after a dose increase. Tell your provider if it does not settle.' },
      { q: 'Can I take ginger with my medicine?', a: 'Ginger is common in food and tea. Ask your pharmacist about concentrated ginger supplements if you take blood thinners or other medicines.' },
      { q: 'Does tirzepatide cause more nausea than semaglutide?', a: 'Some research suggests tirzepatide may carry a higher risk, though it varies by person and dose.' },
    ],
    sources: [
      { title: 'Cleveland Clinic: how to manage GLP-1 side effects', url: 'https://health.clevelandclinic.org/how-to-manage-glp-1-side-effects' },
      { title: 'Weight Watchers: minimising nausea on weight loss medication', url: 'https://www.weightwatchers.com/us/blog/weight-loss/how-minimize-nausea-while-weight-loss-medication' },
      { title: 'Ro: semaglutide nausea relief', url: 'https://ro.co/weight-loss/nausea-ozempic-relief' },
      { title: 'MediaFeed: 7 tips to reduce tirzepatide nausea', url: 'https://www.aol.com/lifestyle/7-tips-reduce-tirzepatide-nausea-115630811.html' },
    ],
  },

  // 7 ---------------------------------------------------------------
  {
    slug: 'hair-loss-on-glp-1-drugs-why-it-happens-and-nutrients-that-matter',
    title: 'Hair Loss on GLP-1 Drugs: Why It Happens and Which Nutrients Matter',
    metaTitle: 'Hair Loss on GLP-1 Drugs: Causes and Key Nutrients',
    description:
      'Why some people notice hair shedding on GLP-1 weight loss, what telogen effluvium is, and which nutrients support healthy hair.',
    excerpt: 'Shedding can be alarming. Here is why it happens, how long it lasts, and what supports healthy hair.',
    date: '2026-12-30',
    readMinutes: 6,
    category: 'GLP-1 Sidekick',
    product: { ...SIDEKICK, blurb: 'Includes zinc, copper, vitamin D3, B-complex vitamins and an amino acid complex.' },
    image: '/images/blog/hair-loss.webp',
    imageAlt: 'Hand combing long brown hair',
    credit: { name: 'Mariia Horobets', handle: 'mashuncell' },
    keywords: ['GLP-1 hair loss', 'ozempic hair loss', 'hair shedding weight loss', 'telogen effluvium semaglutide', 'hair vitamins on tirzepatide'],
    intro:
      'More hair in the shower drain can be scary. For many people on GLP-1 medicines, it is a temporary shedding linked to fast weight loss and eating less. Here is the science in simple terms.',
    takeaways: [
      'Most GLP-1 hair shedding is telogen effluvium, a temporary shedding phase.',
      'Research mainly points to the weight loss itself, not the drug, as the trigger.',
      'Protein, iron, zinc and vitamin D are key nutrients for healthy hair.',
      'Get your levels tested before taking extra supplements. Biotin does not help unless you are low.',
    ],
    sections: [
      {
        h: 'What is happening to your hair?',
        p: [
          'Each hair grows for years, then rests for a few months, then falls out. In telogen effluvium, a stress on the body pushes many hairs into the resting phase at once, so they shed together a few months later.',
          'Big triggers include illness, surgery, and fast weight loss. The American Academy of Dermatology lists losing 20 pounds or more as a possible trigger.',
        ],
      },
      {
        h: 'Is it the medicine or the weight loss?',
        p: [
          'UVA Health says recent research mainly points to rapid weight loss, not the medicine itself. A large study in JAAD International found GLP-1 medicines did not significantly affect hair loss on their own, though changes from the medicine, such as weight loss, might.',
          'Reports suggest about 5 percent of people notice hair loss on a GLP-1, and women may notice it more.',
        ],
      },
      {
        h: 'How long does it last?',
        p: [
          'Telogen effluvium usually lasts about 3 to 6 months. Doctors often reassure patients that it is temporary and tends to get better as weight stabilises and the body adapts. Hair can take several more months to look full again.',
        ],
      },
      {
        h: 'Nutrients that matter for hair',
        ul: [
          'Protein. Hair is made mostly of a protein called keratin. It is easy to eat less protein on a GLP-1 without noticing.',
          'Iron. Low iron stores are a known contributor to shedding. Get a ferritin test before taking iron.',
          'Zinc. Zinc supports normal hair and skin.',
          'Vitamin D. Low levels are linked with hair shedding in some people.',
          'B vitamins, selenium and biotin. These help maintain normal hair, but biotin has no proven benefit unless you are deficient.',
        ],
      },
      {
        h: 'Practical steps',
        ul: [
          'Ask your provider for labs: thyroid, iron and ferritin, zinc, vitamin D and B12.',
          'Make protein a priority at each meal.',
          'Be gentle with your hair. Avoid tight styles and high heat while it is shedding.',
          'Be patient. Give it a few months before judging.',
          'See a dermatologist if shedding is severe, patchy or lasts beyond six months.',
        ],
      },
      {
        h: 'Where GLP-1 Sidekick fits',
        p: [
          'GLP-1 Sidekick™ includes zinc, copper, vitamin D3, B-complex vitamins and a 10,000 mg essential amino acid complex. It is designed to help support everyday nutrition while you eat less. It is not a hair-loss treatment, and it is not a replacement for tests and advice from your provider.',
        ],
      },
    ],
    faqs: [
      { q: 'Will my hair grow back?', a: 'For most people with telogen effluvium, yes. Hair usually returns to normal growth once the trigger settles, though it can take months.' },
      { q: 'Should I take biotin?', a: 'Biotin has no proven benefit unless you are deficient. Ask your provider before starting it, since high doses can affect some lab tests.' },
      { q: 'When is hair loss a sign of something else?', a: 'Patchy loss, scalp pain, or shedding that goes on for more than six months should be checked by a dermatologist.' },
    ],
    sources: [
      { title: 'UVA Health: GLP-1 hair loss', url: 'https://www.uvahealth.com/healthy-balance/glp-1-hair-loss' },
      { title: 'GoodRx: GLP-1 hair loss', url: 'https://www.goodrx.com/classes/glp-1-agonists/glp-1-hair-loss' },
      { title: 'Healthline: Ozempic and hair loss', url: 'https://www.healthline.com/health-news/ozempic-causing-hair-loss' },
      { title: 'Maven Clinic: GLP-1 hair loss', url: 'https://www.mavenclinic.com/post/glp1-hair-loss' },
      { title: 'NewBeauty: preventing hair thinning on GLP-1s', url: 'https://www.newbeauty.com/view/how-to-prevent-hair-thinning-on-glp-1s' },
    ],
  },

  // 8 ---------------------------------------------------------------
  {
    slug: 'berberine-natures-ozempic-what-the-research-says',
    title: 'Berberine, “Nature’s Ozempic”: What the Research Says',
    metaTitle: 'Berberine “Nature’s Ozempic”: What the Research Says',
    description:
      'Is berberine really “nature’s Ozempic”? A balanced look at what studies show about berberine, blood sugar and weight, and what it cannot do.',
    excerpt: 'A catchy nickname, a lot of views. Here is what the studies actually show, and where the claim goes too far.',
    date: '2026-12-30',
    readMinutes: 6,
    category: 'Nature’s GLP-1',
    product: { ...NATURES, blurb: 'Berberine Metabolic Complex (500 mg berberine HCl) with cinnamon, chromium, green tea extract and a probiotic and prebiotic blend.' },
    image: '/images/blog/berberine.webp',
    imageAlt: 'Clusters of red barberries on a leafy branch',
    credit: { name: 'Anton Kotov', handle: 'kotovunspash' },
    keywords: ['berberine', 'nature’s ozempic', 'berberine vs ozempic', 'berberine blood sugar', 'natural GLP-1 support'],
    intro:
      'Berberine has gone viral as “nature’s Ozempic”. It is a fun slogan, but it is also misleading. Here is a fair look at what research says about berberine, and how it differs from prescription GLP-1 medicines.',
    takeaways: [
      'Berberine is a plant compound found in barberry and other plants. It is not a GLP-1 medicine.',
      'Trials suggest it can support healthy blood sugar levels. Weight effects look modest.',
      'Experts say it does not match prescription GLP-1 drugs for weight loss.',
      'It can interact with medicines, so talk to your provider first. Never stop a prescribed medicine on your own.',
    ],
    sections: [
      {
        h: 'Where the nickname comes from',
        p: [
          'Berberine is a yellow plant compound found in barberry, goldenseal and other plants. It has been used in traditional medicine for a long time. National Geographic reports that TikTok videos about it have been viewed more than 100 million times, and the “nature’s Ozempic” label stuck.',
          'The label is a marketing line. Ozempic (semaglutide) works by acting on the GLP-1 receptor, which lowers appetite, slows stomach emptying and affects insulin. Berberine works through different pathways.',
        ],
      },
      {
        h: 'What studies show on blood sugar',
        p: [
          'A meta-analysis of 50 randomised trials with over 4,100 people found berberine reduced fasting blood glucose compared with controls. An earlier 2018 review also found berberine did better than comparison groups on glucose, though the trials were rated low to moderate quality.',
        ],
      },
      {
        h: 'What studies show on weight',
        p: [
          'There is some evidence berberine may support modest weight loss. One review of 18 studies found people taking more than 1 gram a day for eight weeks or longer lost some weight. Ohio State experts say it has been shown to help people lose some weight and lower blood sugar, but it is not as effective as GLP-1 medicines.',
          'UCLA Health says there is no conclusive evidence yet that berberine has effects like GLP-1 drugs.',
        ],
      },
      {
        h: '“Natural GLP-1”: what the experts say',
        p: [
          'A UAB expert explains that some foods and supplements can raise the body’s own GLP-1 release, but that does not mean the same weight loss as a prescription. Naturally released GLP-1 does not stay in the bloodstream for long, which is one reason it does not act like the medicines.',
        ],
      },
      {
        h: 'Safety: what to know before you try it',
        ul: [
          'Talk to your provider or pharmacist first. Berberine can lower blood sugar and can interact with medicines, including diabetes medicines.',
          'Do not use it in place of a prescribed medicine.',
          'It is generally not advised in pregnancy or breastfeeding.',
          'Stomach upset, such as cramps or loose stools, is a common complaint.',
          'Choose products with third-party testing and clear amounts on the label.',
        ],
      },
      {
        h: 'Where Nature’s GLP-1 fits',
        p: [
          'Nature’s GLP-1™ is a dietary supplement designed to help support your body’s natural GLP-1 pathways. Each serving includes a Berberine Metabolic Complex with 500 mg berberine HCl, cinnamon extract, chromium picolinate, green tea extract and a probiotic and prebiotic blend. It is vegan, non-GMO, third-party tested and GMP certified.',
          'It is made to support healthy blood sugar levels, metabolism and appetite regulation as part of a healthy lifestyle. It is not a replacement for prescription medicines.',
        ],
      },
    ],
    faqs: [
      { q: 'Is berberine the same as Ozempic?', a: 'No. They work in different ways, and berberine does not give the same weight loss as prescription GLP-1 medicines.' },
      { q: 'Can I take berberine with a GLP-1 medicine?', a: 'Ask your provider first. Both can affect blood sugar and digestion.' },
      { q: 'How long does berberine take to work?', a: 'Studies often run eight weeks or more. Results vary and are modest.' },
    ],
    sources: [
      { title: 'UCLA Health: what to know about berberine', url: 'https://www.uclahealth.com/news/article/what-know-about-berberine-so-called-natures-ozempic' },
      { title: 'UAB: can supplements match GLP-1 weight loss drugs?', url: 'https://www.uab.edu/news/news-you-can-use/can-supplements-match-glp-1-weight-loss-drugs' },
      { title: 'Ohio State Health: does berberine help with weight loss?', url: 'https://health.osu.edu/wellness/exercise-and-nutrition/berberine-weight-loss' },
      { title: 'GoodRx: berberine and weight loss', url: 'https://www.goodrx.com/conditions/weight-loss/berberine' },
      { title: 'AAFP: berberine lacks rigorous evidence', url: 'https://www.aafp.org/afp/afp-community-blog/weight-loss-fad-berberine-natures-ozempic-lacks-rigorous-evidence-has-potential-harms' },
      { title: 'Medical Research: berberine, what the RCT evidence shows', url: 'https://medicalresearch.com/berberine-in-the-age-of-ozempic-discussing-what-the-rct-evidence-shows/' },
    ],
  },
];

export const categories = ['GLP-1 SkinSaver', 'GLP-1 Sidekick', 'Nature’s GLP-1'] as const;
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
