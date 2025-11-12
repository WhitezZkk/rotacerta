export type LatLngTuple = [number, number];

export interface Place {
  id: string;
  name: string;
  address: string;
  position: LatLngTuple;
}

export interface Instruction {
  stepIndex: number;
  text: string;
  distance: string;
  icon: 'straight' | 'left' | 'right' | 'slight-left' | 'slight-right' | 'uturn' | 'destination';
}

export interface Route {
  eta: string;
  distance: string;
  destinationName: string;
  destinationAddress: string;
  polyline: LatLngTuple[];
  instructions: Instruction[];
}

export interface MapStyle {
  name: string;
  url: string;
}
