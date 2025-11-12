import React, { useEffect, useRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Route, LatLngTuple, Place } from '../types';
import { CarIcon, DestinationIcon } from './Icons';

// Use L from the global scope, injected by index.html
declare const L: any;

interface MapWrapperProps {
  userPosition: LatLngTuple | null;
  route: Route | null;
  destination: Place | null;
  mapStyleUrl: string;
  onMapClick: (latlng: LatLngTuple) => void;
}

const MapWrapper: React.FC<MapWrapperProps> = ({ userPosition, route, destination, mapStyleUrl, onMapClick }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const userMarkerRef = useRef<any>(null);
  const routePolylineRef = useRef<any>(null);
  const destinationMarkerRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);

  const userIcon = L.divIcon({
    html: renderToStaticMarkup(<CarIcon className="w-8 h-8 text-blue-500 drop-shadow-lg" />),
    className: '',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });

  const destinationIcon = L.divIcon({
    html: renderToStaticMarkup(<DestinationIcon className="w-10 h-10 text-red-500 drop-shadow-lg" />),
    className: '',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });

  // Initialize map
  useEffect(() => {
    if (mapContainerRef.current && !mapRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [-23.5505, -46.6333], // São Paulo
        zoom: 13,
      });
      mapRef.current = map;

      tileLayerRef.current = L.tileLayer(mapStyleUrl).addTo(map);

      map.on('click', (e: any) => {
        onMapClick([e.latlng.lat, e.latlng.lng]);
      });
    }
  }, [mapStyleUrl, onMapClick]);

  // Update map style
  useEffect(() => {
    if (tileLayerRef.current) {
      tileLayerRef.current.setUrl(mapStyleUrl);
    }
  }, [mapStyleUrl]);
  
  // Update user position and map view
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !userPosition) return;
    
    if (userMarkerRef.current) {
      userMarkerRef.current.setLatLng(userPosition);
    } else {
      userMarkerRef.current = L.marker(userPosition, { icon: userIcon }).addTo(map);
    }

    if (!route && !destination) {
        map.setView(userPosition, map.getZoom() < 16 ? 16 : map.getZoom());
    }

  }, [userPosition, route, destination, userIcon]);

  // Update route and destination on map
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear previous route layers
    if (routePolylineRef.current) map.removeLayer(routePolylineRef.current);
    if (destinationMarkerRef.current) map.removeLayer(destinationMarkerRef.current);
    routePolylineRef.current = null;
    destinationMarkerRef.current = null;
    
    if (route && route.polyline.length > 0) {
      // Draw new route
      routePolylineRef.current = L.polyline(route.polyline, { color: '#3b82f6', weight: 6, opacity: 0.8 }).addTo(map);
      
      const destinationLatLng = route.polyline[route.polyline.length - 1];
      destinationMarkerRef.current = L.marker(destinationLatLng, { icon: destinationIcon }).addTo(map);
      
      // Fit map to route bounds
      const bounds = L.latLngBounds(route.polyline);
      if (userPosition) {
        bounds.extend(userPosition);
      }
      map.fitBounds(bounds.pad(0.2));

    } else if (destination) {
      // If there's a destination but no route yet, show marker and center map
      destinationMarkerRef.current = L.marker(destination.position, { icon: destinationIcon }).addTo(map);
      map.setView(destination.position, 16);
    }
  }, [route, destination, userPosition, destinationIcon]);

  return <div ref={mapContainerRef} className="h-full w-full" />;
};

export default React.memo(MapWrapper);
