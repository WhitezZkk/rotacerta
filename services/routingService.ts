import { LatLngTuple, Route, Place } from '../types';

// Mock data for places in São Paulo
const mockPlaces: Place[] = [
  { id: '1', name: 'Museu de Arte de São Paulo (MASP)', address: 'Av. Paulista, 1578 - Bela Vista', position: [-23.5614, -46.6582] },
  { id: '2', name: 'Parque Ibirapuera', address: 'Av. Pedro Álvares Cabral - Vila Mariana', position: [-23.5882, -46.6579] },
  { id: '3', name: 'Mercado Municipal de São Paulo', address: 'R. da Cantareira, 306 - Centro Histórico', position: [-23.5414, -46.6293] },
  { id: '4', name: 'Pinacoteca de São Paulo', address: 'Praça da Luz, 2 - Luz', position: [-23.5348, -46.6342] },
  { id: '5', name: 'Shopping Pátio Paulista', address: 'R. Treze de Maio, 1947 - Bela Vista', position: [-23.5694, -46.6488] },
];

// This is a mock service. In a real app, this would call a routing API.
// The route is a path from Parque Ibirapuera to MASP in São Paulo, Brazil.
// Fix: Explicitly type mockRouteData to match the Route interface partially.
// This ensures polyline is treated as LatLngTuple[] and instruction icons are correctly typed.
const mockRouteData: Omit<Route, 'destinationName' | 'destinationAddress'> = {
  eta: '18 min',
  distance: '5.2 km',
  polyline: [
    [-23.5882, -46.6579], [-23.5875, -46.6585], [-23.5860, -46.6599], [-23.5845, -46.6613],
    [-23.5830, -46.6627], [-23.5815, -46.6620], [-23.5800, -46.6613], [-23.5785, -46.6606],
    [-23.5770, -46.6599], [-23.5755, -46.6592], [-23.5740, -46.6585], [-23.5725, -46.6578],
    [-23.5710, -46.6571], [-23.5695, -46.6564], [-23.5680, -46.6557], [-23.5665, -46.6550],
    [-23.5650, -46.6543], [-23.5635, -46.6536], [-23.5620, -46.6529], [-23.5615, -46.6535],
    [-23.5610, -46.6542], [-23.5609, -46.6550], [-23.5608, -46.6560], [-23.5610, -46.6568],
    [-23.5612, -46.6575], [-23.5614, -46.6582]
  ],
  instructions: [
    { stepIndex: 0, text: 'Siga na Av. Pedro Álvares Cabral', distance: '1.2 km', icon: 'straight' },
    { stepIndex: 5, text: 'Vire à direita na R. Mal. Estenio de Albuquerque', distance: '800 m', icon: 'right' },
    { stepIndex: 12, text: 'Vire levemente à esquerda para a Av. Brg. Luís Antônio', distance: '2.5 km', icon: 'slight-left' },
    { stepIndex: 22, text: 'Vire à direita na Av. Paulista', distance: '700 m', icon: 'right' },
    { stepIndex: 25, text: 'Seu destino está à direita', distance: '0 m', icon: 'destination' }
  ]
};

export const getRoute = (origin: LatLngTuple, destination: Place): Promise<Route> => {
  console.log(`Fetching route from ${origin} to ${destination.name}`);
  return new Promise((resolve) => {
    setTimeout(() => {
      const route: Route = {
        ...mockRouteData,
        destinationName: destination.name,
        destinationAddress: destination.address,
      };
      resolve(route);
    }, 1500); // Simulate network delay
  });
};

export const searchPlaces = (query: string): Promise<Place[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!query.trim()) {
        resolve([]);
        return;
      }
      const lowerCaseQuery = query.toLowerCase();
      const results = mockPlaces.filter(p => 
        p.name.toLowerCase().includes(lowerCaseQuery) || 
        p.address.toLowerCase().includes(lowerCaseQuery)
      );
      resolve(results);
    }, 300); // Simulate network delay for autocomplete
  });
};

export const reverseGeocode = (position: LatLngTuple): Promise<Place> => {
  return new Promise((resolve) => {
      setTimeout(() => {
          resolve({
              id: `rev-geocode-${Date.now()}`,
              name: 'Localização Selecionada',
              address: `Coords: ${position[0].toFixed(4)}, ${position[1].toFixed(4)}`,
              position: position
          });
      }, 300);
  });
};