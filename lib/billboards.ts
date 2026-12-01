export type Billboard = {
  id: string;
  name: string;
  type: string;
  location: string;
  area: string;
  dims: string;
  traffic: string;
  monthlyRate: number;
  available: boolean;
  image: string;
  imageAlt: string;
};

export const BILLBOARDS: Billboard[] = [
  {
    id: 'lkj-01',
    name: 'Lekki-Epe Expressway Gantry',
    type: 'Gantry',
    location: 'Lekki-Epe Expressway, opposite Skymit Motors',
    area: 'Lekki',
    dims: '18m x 6m',
    traffic: '1.2M+ monthly impressions',
    monthlyRate: 4500000,
    available: true,
    image: 'https://images.unsplash.com/photo-1699480114704-ac153307d2a0?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Large roadside billboard beside a busy highway',
  },
  {
    id: 'ikj-04',
    name: 'Third Mainland Bridge Unipole',
    type: 'Unipole',
    location: 'Third Mainland Bridge, Lagos-Ikorodu approach',
    area: 'Lagos Island',
    dims: '24m x 9m',
    traffic: '2.8M+ monthly impressions',
    monthlyRate: 6800000,
    available: true,
    image: 'https://images.unsplash.com/photo-1513757378314-e46255f6ed16?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Large billboard structure against a bright sky',
  },
  {
    id: 'vgs-07',
    name: 'Ahmadu Bello Way Spectacular',
    type: 'Spectacular',
    location: 'Ahmadu Bello Way, by 1004 Estate',
    area: 'Victoria Island',
    dims: '30m x 12m',
    traffic: '3.1M+ monthly impressions',
    monthlyRate: 9200000,
    available: false,
    image: 'https://images.unsplash.com/photo-1616101811331-e081942f2c7e?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Large spectacular billboard above a busy city square',
  },
  {
    id: 'iky-12',
    name: 'Ikeja Allen Avenue Portrait',
    type: 'Portrait Lightbox',
    location: 'Allen Avenue, opposite Allen Junction',
    area: 'Ikeja',
    dims: '6m x 12m',
    traffic: '950K+ monthly impressions',
    monthlyRate: 2800000,
    available: true,
    image: 'https://images.unsplash.com/photo-1610376096719-9819725cfb00?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Portrait advertising lightbox on a city street',
  },
  {
    id: 'sur-02',
    name: 'Ikorodu Road Billboards',
    type: '48-Sheet',
    location: 'Ikorodu Road, by Maryland Interchange',
    area: 'Maryland',
    dims: '12m x 6m',
    traffic: '1.6M+ monthly impressions',
    monthlyRate: 3100000,
    available: true,
    image: 'https://images.unsplash.com/photo-1576864333214-b2cee50f8283?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Colourful outdoor billboard beside an urban road',
  },
  {
    id: 'ape-09',
    name: 'Apapa-Oshodi Express Wall Mural',
    type: 'Wall Mural',
    location: 'Apapa-Oshodi Expressway, by Tin Can Island',
    area: 'Apapa',
    dims: '40m x 10m',
    traffic: '1.9M+ monthly impressions',
    monthlyRate: 5400000,
    available: true,
    image: 'https://images.unsplash.com/photo-1560439124-500b186b9837?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Large painted wall mural on an urban building',
  },
  {
    id: 'ajh-15',
    name: 'Agege Motor Road Digital LED',
    type: 'Digital LED',
    location: 'Agege Motor Road, by Oshodi Transport Interchange',
    area: 'Oshodi',
    dims: '9m x 5m',
    traffic: '2.2M+ monthly impressions',
    monthlyRate: 7500000,
    available: true,
    image: 'https://images.unsplash.com/photo-1712757057495-016f69c8edbd?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bright digital billboard lighting up a city street at night',
  },
  {
    id: 'bgs-20',
    name: 'Badagry Roundabout Billboard',
    type: '48-Sheet',
    location: 'Badagry Roundabout, Lagos-Badagry Expressway',
    area: 'Badagry',
    dims: '12m x 6m',
    traffic: '780K+ monthly impressions',
    monthlyRate: 1900000,
    available: false,
    image: 'https://images.unsplash.com/photo-1593363725982-860117ff8b78?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Billboard beside a neighborhood road',
  },
];
