export interface City {
  id: string;
  name: string;
  slug: string;
  intro: string;
  localKeywords: string;
  nearByCities: string[];
}

export const CITIES: City[] = [
  {
    id: 'delhi',
    name: 'Delhi',
    slug: 'delhi',
    intro: 'Delhi is India\'s commercial capital and a thriving hub for distributors, manufacturers, and enterprise D2C brands. We help Delhi-based businesses achieve profitable growth through data-driven Amazon marketing, TACOS optimization, and enterprise-scale supply chain alignment.',
    localKeywords: 'Amazon marketing agency in Delhi, Amazon marketing company in Delhi, Amazon PPC agency in Delhi, Amazon advertising agency Delhi, Amazon SEO services Delhi, Amazon seller central consultant Delhi',
    nearByCities: ['noida', 'gurgaon', 'ghaziabad']
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    slug: 'mumbai',
    intro: 'Mumbai is India\'s financial capital and a thriving hub for D2C brands, beauty and fashion companies, funded startups, and export houses. We help Mumbai-based businesses achieve premium brand positioning and profitable growth through strategic Amazon marketing, TACOS optimization, and investor-grade performance tracking.',
    localKeywords: 'Amazon marketing agency in Mumbai, Amazon marketing company in Mumbai, Amazon PPC agency in Mumbai, Amazon advertising agency Mumbai, Amazon SEO services Mumbai, Amazon seller central consultant Mumbai',
    nearByCities: ['pune', 'nashik']
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    slug: 'bengaluru',
    intro: 'Bangalore is India\'s startup capital with 25,000+ active startups and tech companies. We help Bangalore D2C brands, health supplements, electronics, and VC-backed startups achieve data-driven Amazon growth through TACOS optimization, contribution margin tracking, and investor-grade performance reporting.',
    localKeywords: 'Amazon marketing company in Bangalore, Amazon PPC agency in Bangalore, Amazon advertising agency Bangalore, Amazon SEO services Bangalore, Amazon seller central consultant Bangalore, Amazon account management company Bangalore',
    nearByCities: ['coimbatore', 'visakhapatnam']
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    slug: 'hyderabad',
    intro: 'Hyderabad is a pharma, nutraceutical, and export hub with 2,500+ sellers from HITEC City, Gachibowli, Genome Valley, and Banjara Hills. We help pharma brands, supplement sellers, D2C startups, and export manufacturers achieve profitable Amazon growth through TACOS optimization, compliance expertise, and scalable marketplace operations.',
    localKeywords: 'Amazon marketing company in Hyderabad, Amazon PPC agency in Hyderabad, Amazon advertising agency Hyderabad, Amazon SEO services Hyderabad, Amazon seller central consultant Hyderabad, Amazon account management company Hyderabad',
    nearByCities: ['visakhapatnam', 'nagpur']
  },
  {
    id: 'chennai',
    name: 'Chennai',
    slug: 'chennai',
    intro: 'Chennai\'s manufacturing base makes it ideal for Amazon sellers. We offer comprehensive Amazon marketing services for Chennai-based manufacturers and D2C brands.',
    localKeywords: 'Amazon marketing agency in Chennai, Amazon seller consultant Chennai',
    nearByCities: ['coimbatore', 'kochi']
  },
  {
    id: 'pune',
    name: 'Pune',
    slug: 'pune',
    intro: 'Pune is a manufacturing and entrepreneurial hub with 3,000+ SME sellers and manufacturers from the Chakan industrial belt, Hinjewadi tech cluster, and Pimpri Chinchwad. We help Pune manufacturers, auto parts sellers, and D2C brands achieve profitable Amazon growth through TACOS optimization, inventory-led scaling, and contribution margin tracking.',
    localKeywords: 'Amazon marketing company in Pune, Amazon PPC agency in Pune, Amazon advertising agency Pune, Amazon SEO services Pune, Amazon seller central consultant Pune, Amazon account management company Pune',
    nearByCities: ['mumbai', 'nashik']
  },
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    slug: 'ahmedabad',
    intro: 'Ahmedabad is a business hub with growing Amazon seller presence. We help Ahmedabad-based sellers improve product rankings, manage ads, and increase profitability.',
    localKeywords: 'Amazon marketing agency in Ahmedabad, Amazon seller consultant Ahmedabad',
    nearByCities: ['rajkot', 'vadodara']
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    slug: 'kolkata',
    intro: 'Kolkata\'s vibrant seller community is tapping into Amazon\'s massive customer base. Our Amazon marketing services help Kolkata sellers build profitable businesses.',
    localKeywords: 'Amazon marketing agency in Kolkata, Amazon seller expert Kolkata',
    nearByCities: ['patna', 'guwahati']
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    slug: 'jaipur',
    intro: 'Jaipur\'s artisans and manufacturers are increasingly selling on Amazon. We provide Amazon marketing and listing optimization services tailored for Jaipur sellers.',
    localKeywords: 'Amazon marketing agency in Jaipur, Amazon seller consultant Jaipur',
    nearByCities: ['jodhpur', 'chandigarh']
  },
  {
    id: 'surat',
    name: 'Surat',
    slug: 'surat',
    intro: 'Surat\'s manufacturing sector is a goldmine for Amazon sellers. Our Amazon marketing services help Surat-based sellers compete and scale on the marketplace.',
    localKeywords: 'Amazon marketing agency in Surat, Amazon seller expert Surat',
    nearByCities: ['vadodara', 'rajkot']
  },
  {
    id: 'lucknow',
    name: 'Lucknow',
    slug: 'lucknow',
    intro: 'Lucknow\'s growing seller base needs expert guidance to succeed on Amazon. We offer comprehensive Amazon marketing and profitability optimization services.',
    localKeywords: 'Amazon marketing agency in Lucknow, Amazon seller consultant Lucknow',
    nearByCities: ['chandigarh', 'patna']
  },
  {
    id: 'indore',
    name: 'Indore',
    slug: 'indore',
    intro: 'Indore\'s business-friendly environment is attracting marketplace sellers. Our Amazon marketing services help Indore sellers build profitable, sustainable businesses.',
    localKeywords: 'Amazon marketing agency in Indore, Amazon seller expert Indore',
    nearByCities: ['bhopal', 'rajkot']
  },
  {
    id: 'bhopal',
    name: 'Bhopal',
    slug: 'bhopal',
    intro: 'Bhopal\'s emerging seller community is discovering Amazon\'s potential. We provide expert Amazon marketing and listing optimization services for Bhopal-based sellers.',
    localKeywords: 'Amazon marketing agency in Bhopal, Amazon seller consultant Bhopal',
    nearByCities: ['indore', 'lucknow']
  },
  {
    id: 'chandigarh',
    name: 'Chandigarh',
    slug: 'chandigarh',
    intro: 'Chandigarh\'s progressive business landscape supports growing Amazon sellers. Our Amazon marketing services help Chandigarh sellers achieve higher sales and margins.',
    localKeywords: 'Amazon marketing agency in Chandigarh, Amazon seller expert Chandigarh',
    nearByCities: ['ludhiana', 'lucknow']
  },
  {
    id: 'noida',
    name: 'Noida',
    slug: 'noida',
    intro: 'Noida\'s proximity to Delhi makes it a hub for marketplace sellers. We offer comprehensive Amazon marketing services for Noida-based brands and entrepreneurs.',
    localKeywords: 'Amazon marketing agency in Noida, Amazon seller consultant Noida',
    nearByCities: ['delhi', 'gurugram', 'ghaziabad']
  },
  {
    id: 'gurugram',
    name: 'Gurugram',
    slug: 'gurugram',
    intro: 'Gurugram\'s corporate culture is merging with entrepreneurship on Amazon. Our Amazon marketing services help Gurugram sellers build scalable, profitable businesses.',
    localKeywords: 'Amazon marketing agency in Gurugram, Amazon seller expert Gurugram',
    nearByCities: ['delhi', 'noida']
  },
  {
    id: 'gurgaon',
    name: 'Gurgaon',
    slug: 'gurgaon',
    intro: 'Gurgaon is a thriving hub for Amazon sellers and D2C brands. Our comprehensive Amazon marketing services help Gurgaon-based businesses achieve profitable growth through expert PPC management, SEO optimization, and full-funnel strategies.',
    localKeywords: 'Amazon marketing company in Gurgaon, Amazon PPC agency in Gurgaon, Amazon advertising agency in Gurgaon, Amazon SEO services Gurgaon, Amazon seller central consultant Gurgaon, amazon account management company gurgaon',
    nearByCities: ['delhi', 'noida', 'gurugram']
  },
  {
    id: 'ghaziabad',
    name: 'Ghaziabad',
    slug: 'ghaziabad',
    intro: 'Ghaziabad is rapidly emerging as a marketplace seller hub. We help Ghaziabad-based sellers optimize Amazon listings, manage ads, and maximize profitability.',
    localKeywords: 'Amazon marketing agency in Ghaziabad, Amazon seller consultant Ghaziabad',
    nearByCities: ['delhi', 'noida']
  },
  {
    id: 'nagpur',
    name: 'Nagpur',
    slug: 'nagpur',
    intro: 'Nagpur\'s growing seller community is tapping into Amazon\'s nationwide reach. Our Amazon marketing services help Nagpur sellers improve rankings and sales.',
    localKeywords: 'Amazon marketing agency in Nagpur, Amazon seller expert Nagpur',
    nearByCities: ['hyderabad', 'bhopal']
  },
  {
    id: 'coimbatore',
    name: 'Coimbatore',
    slug: 'coimbatore',
    intro: 'Coimbatore\'s industrial base is perfect for marketplace expansion. We provide Amazon marketing and listing optimization services for Coimbatore manufacturers.',
    localKeywords: 'Amazon marketing agency in Coimbatore, Amazon seller consultant Coimbatore',
    nearByCities: ['chennai', 'kochi']
  },
  {
    id: 'kochi',
    name: 'Kochi',
    slug: 'kochi',
    intro: 'Kochi\'s thriving e-commerce ecosystem needs expert Amazon marketing guidance. We help Kochi sellers build profitable Amazon businesses with data-driven strategies.',
    localKeywords: 'Amazon marketing agency in Kochi, Amazon seller expert Kochi',
    nearByCities: ['coimbatore', 'chennai']
  },
  {
    id: 'visakhapatnam',
    name: 'Visakhapatnam',
    slug: 'visakhapatnam',
    intro: 'Visakhapatnam\'s emerging seller base is discovering marketplace potential. Our Amazon marketing services help Visakhapatnam sellers achieve sustainable growth.',
    localKeywords: 'Amazon marketing agency in Visakhapatnam, Amazon seller consultant Visakhapatnam',
    nearByCities: ['hyderabad', 'nagpur']
  },
  {
    id: 'patna',
    name: 'Patna',
    slug: 'patna',
    intro: 'Patna\'s marketplace sellers are leveraging Amazon\'s customer base. We offer comprehensive Amazon marketing services for Patna-based brands and entrepreneurs.',
    localKeywords: 'Amazon marketing agency in Patna, Amazon seller expert Patna',
    nearByCities: ['kolkata', 'lucknow']
  },
  {
    id: 'vadodara',
    name: 'Vadodara',
    slug: 'vadodara',
    intro: 'Vadodara\'s manufacturing strength translates to marketplace opportunity. Our Amazon marketing services help Vadodara sellers compete nationally and scale profitably.',
    localKeywords: 'Amazon marketing agency in Vadodara, Amazon seller consultant Vadodara',
    nearByCities: ['ahmedabad', 'surat']
  },
  {
    id: 'ludhiana',
    name: 'Ludhiana',
    slug: 'ludhiana',
    intro: 'Ludhiana\'s industrial heritage is ideal for Amazon sellers. We help Ludhiana-based manufacturers optimize Amazon listings and maximize profitability.',
    localKeywords: 'Amazon marketing agency in Ludhiana, Amazon seller expert Ludhiana',
    nearByCities: ['chandigarh', 'gurugram']
  },
  {
    id: 'nashik',
    name: 'Nashik',
    slug: 'nashik',
    intro: 'Nashik\'s agricultural and manufacturing base supports growing sellers. Our Amazon marketing services help Nashik sellers build sustainable businesses on the platform.',
    localKeywords: 'Amazon marketing agency in Nashik, Amazon seller consultant Nashik',
    nearByCities: ['pune', 'mumbai']
  },
  {
    id: 'rajkot',
    name: 'Rajkot',
    slug: 'rajkot',
    intro: 'Rajkot\'s manufacturing sector is increasingly moving online to Amazon. We provide Amazon marketing and optimization services for Rajkot-based sellers.',
    localKeywords: 'Amazon marketing agency in Rajkot, Amazon seller expert Rajkot',
    nearByCities: ['ahmedabad', 'surat']
  },
  {
    id: 'dehradun',
    name: 'Dehradun',
    slug: 'dehradun',
    intro: 'Dehradun\'s emerging startup ecosystem is exploring marketplace opportunities. Our Amazon marketing services help Dehradun sellers establish and grow Amazon presence.',
    localKeywords: 'Amazon marketing agency in Dehradun, Amazon seller consultant Dehradun',
    nearByCities: ['chandigarh', 'lucknow']
  },
  {
    id: 'bhubaneswar',
    name: 'Bhubaneswar',
    slug: 'bhubaneswar',
    intro: 'Bhubaneswar\'s growing seller community is leveraging Amazon for growth. We offer comprehensive Amazon marketing services for Bhubaneswar-based sellers.',
    localKeywords: 'Amazon marketing agency in Bhubaneswar, Amazon seller consultant Bhubaneswar',
    nearByCities: ['kolkata', 'visakhapatnam']
  },
  {
    id: 'guwahati',
    name: 'Guwahati',
    slug: 'guwahati',
    intro: 'Guwahati\'s sellers are tapping into Amazon\'s Northeast expansion. We provide expert Amazon marketing and profitability optimization services for Guwahati sellers.',
    localKeywords: 'Amazon marketing agency in Guwahati, Amazon seller expert Guwahati',
    nearByCities: ['kolkata', 'bhubaneswar']
  },
  {
    id: 'jodhpur',
    name: 'Jodhpur',
    slug: 'jodhpur',
    intro: 'Jodhpur\'s artisans and craftspeople are finding success on Amazon. Our Amazon marketing services help Jodhpur sellers showcase products and scale profitably.',
    localKeywords: 'Amazon marketing agency in Jodhpur, Amazon seller consultant Jodhpur',
    nearByCities: ['jaipur', 'ahmedabad']
  }
];

export const getCityBySlug = (slug: string): City | undefined => {
  return CITIES.find(city => city.slug === slug.toLowerCase());
};

export const getNearbyCity = (slug: string): City[] => {
  const city = getCityBySlug(slug);
  if (!city) return [];
  return city.nearByCities
    .map(slug => getCityBySlug(slug))
    .filter((city): city is City => city !== undefined);
};
