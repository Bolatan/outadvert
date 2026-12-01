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
    imageAlt: 'Large billboard on the side of a road',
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
    imageAlt: 'Large rectangular billboard standing against the sky',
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
    image: 'https://images.unsplash.com/photo-1647923822124-d8f3efb8adee?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Large billboard on top of a tall city building',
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
    image: 'https://images.unsplash.com/photo-1635873432087-50eba4c4392d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Glowing advertising lightbox at a bus stop at night',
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
    image: 'https://images.unsplash.com/photo-1576608583800-2dea5261c7ee?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Vehicles on a busy road beside buildings with billboards',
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
    image: 'https://images.unsplash.com/photo-1560196327-cca0a731441b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Large billboard on the side of a building',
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
    image: 'https://images.unsplash.com/photo-1762417582194-7f0978f43fa0?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bright digital billboards lighting up a city street at night',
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
    image: 'https://images.unsplash.com/photo-1777244928412-b9e580831194?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Billboard on top of a building against a blue sky',
  },
];
