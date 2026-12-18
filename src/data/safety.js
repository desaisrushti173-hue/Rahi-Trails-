export const INITIAL_SAFETY_TRIP = {
  id: 'safety-demo-BK-1041',
  bookingId: 'BK-1041',
  guideId: 'guide-1',
  touristId: 'tourist-1',
  guideName: 'Mrunmayee Shirgaonkar',
  touristName: 'Aarav Kulkarni',
  destination: 'Ratnadurg Fort',
  status: 'en_route',
  isSampleDemo: true,
  consent: {
    tourist: false,
    guide: false,
    touristEmergency: false,
    guideEmergency: false,
  },
  locations: {
    tourist: { lat: 16.9902, lon: 73.3102, source: 'simulation' },
    guide: { lat: 16.991, lon: 73.311, source: 'simulation' },
  },
  updatedAt: '2026-12-17T00:00:00.000Z',
};

export const RATNAGIRI_POLICE_STATIONS = [
  {
    id: 'ratnagiri-railway-police',
    name: 'Ratnagiri Railway Police Station',
    lat: 17.0030256,
    lon: 73.3569005,
    mapUrl: 'https://www.openstreetmap.org/?mlat=17.0030256&mlon=73.3569005#map=16/17.0030/73.3569',
  },
];

const DESTINATION_COORDINATES = {
  'Ratnadurg Fort': [16.986, 73.299],
  Ganpatipule: [17.145, 73.267],
  'Aare-Ware Beach': [17.093, 73.259],
  'Jaigad Fort': [17.293, 73.205],
  Pawas: [16.955, 73.263],
  'Thibaw Palace': [16.986, 73.31],
};

export function getSimulatedLocation(destination, participant) {
  const [lat, lon] = DESTINATION_COORDINATES[destination] || [16.99, 73.31];
  const offset = participant === 'guide' ? 0.001 : -0.001;
  return {
    lat: Number((lat + offset).toFixed(6)),
    lon: Number((lon + offset).toFixed(6)),
    source: 'simulation',
    updatedAt: new Date().toISOString(),
  };
}

function distanceInKilometers(lat1, lon1, lat2, lon2) {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const latDistance = radians(lat2 - lat1);
  const lonDistance = radians(lon2 - lon1);
  const a =
    Math.sin(latDistance / 2) ** 2 +
    Math.cos(radians(lat1)) *
      Math.cos(radians(lat2)) *
      Math.sin(lonDistance / 2) ** 2;
  return 2 * earthRadiusKm * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function getNearestPoliceStation({ lat, lon }) {
  return RATNAGIRI_POLICE_STATIONS.map((station) => ({
    ...station,
    distanceKm: distanceInKilometers(lat, lon, station.lat, station.lon),
  })).sort((a, b) => a.distanceKm - b.distanceKm)[0];
}
