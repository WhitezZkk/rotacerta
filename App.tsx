import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useGeolocation } from './hooks/useGeolocation';
import { getRoute, reverseGeocode } from './services/routingService';
import { Route, Instruction, MapStyle, LatLngTuple, Place } from './types';
import { MAP_STYLES } from './constants';
import MapWrapper from './components/MapWrapper';
import SearchBar from './components/SearchBar';
import RouteInfoPanel from './components/RouteInfoPanel';
import NavigationPanel from './components/NavigationPanel';
import MapStyleToggle from './components/MapStyleToggle';
import { CarIcon } from './components/Icons';

export default function App() {
  const { position, error: geoError } = useGeolocation();
  const [currentPosition, setCurrentPosition] = useState<LatLngTuple | null>(null);
  const [destination, setDestination] = useState<Place | null>(null);
  const [route, setRoute] = useState<Route | null>(null);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [mapStyle, setMapStyle] = useState<MapStyle>(MAP_STYLES[0]);
  const [currentInstructionIndex, setCurrentInstructionIndex] = useState(0);

  const navigationIntervalRef = useRef<number | null>(null);
  const currentRouteStepRef = useRef(0);

  useEffect(() => {
    if (position) {
      const newPos: LatLngTuple = [position.coords.latitude, position.coords.longitude];
      if (!isNavigating) {
        setCurrentPosition(newPos);
      }
    }
  }, [position, isNavigating]);

  const handlePlaceSelected = useCallback(async (place: Place) => {
    if (!currentPosition) {
      alert('Aguardando sua localização atual...');
      return;
    }
    setIsLoading(true);
    setDestination(place);
    setIsNavigating(false);
    setRoute(null);
    setCurrentInstructionIndex(0);
    currentRouteStepRef.current = 0;

    try {
      const fetchedRoute = await getRoute(currentPosition, place);
      setRoute(fetchedRoute);
    } catch (e) {
      console.error(e);
      alert('Não foi possível encontrar uma rota. Tente um destino diferente.');
      setDestination(null);
    } finally {
      setIsLoading(false);
    }
  }, [currentPosition]);

  const handleMapClick = useCallback(async (latlng: LatLngTuple) => {
    if(isNavigating) return;
    
    setIsLoading(true);
    try {
        const place = await reverseGeocode(latlng);
        handlePlaceSelected(place);
    } catch(e) {
        console.error("Reverse geocode failed", e);
        alert("Não foi possível identificar o local clicado.");
        setIsLoading(false);
    }
  }, [isNavigating, handlePlaceSelected]);


  const startNavigation = useCallback(() => {
    if (!route) return;
    
    setIsNavigating(true);
    currentRouteStepRef.current = 0;
    setCurrentInstructionIndex(0);

    navigationIntervalRef.current = window.setInterval(() => {
      currentRouteStepRef.current += 1;
      const currentStep = currentRouteStepRef.current;
      
      if (currentStep >= route.polyline.length) {
        if (navigationIntervalRef.current) clearInterval(navigationIntervalRef.current);
        setIsNavigating(false);
        alert('Você chegou ao seu destino!');
        setRoute(null);
        setDestination(null);
        return;
      }
      
      setCurrentPosition(route.polyline[currentStep]);
      
      const nextInstructionIndex = route.instructions.findIndex(instr => instr.stepIndex > currentStep);
      const newInstructionIndex = nextInstructionIndex === -1 ? route.instructions.length - 1 : Math.max(0, nextInstructionIndex - 1);

      if(newInstructionIndex !== currentInstructionIndex) {
        setCurrentInstructionIndex(newInstructionIndex);
      }
    }, 1000); // Simulates movement every second
  }, [route, currentInstructionIndex]);

  const resetState = useCallback(() => {
    if (navigationIntervalRef.current) {
      clearInterval(navigationIntervalRef.current);
    }
    setIsNavigating(false);
    setRoute(null);
    setDestination(null);
    currentRouteStepRef.current = 0;
    setCurrentInstructionIndex(0);
     if (position) {
      setCurrentPosition([position.coords.latitude, position.coords.longitude]);
    }
  }, [position]);

  const currentInstruction: Instruction | null = route && isNavigating ? route.instructions[currentInstructionIndex] : null;

  return (
    <main className="relative h-screen w-screen overflow-hidden font-sans bg-gray-900 text-white">
      <MapWrapper 
        userPosition={currentPosition} 
        route={route} 
        destination={destination}
        mapStyleUrl={mapStyle.url}
        onMapClick={handleMapClick}
      />

      <div className="absolute top-0 left-0 right-0 p-4 z-10">
        <SearchBar 
            onPlaceSelected={handlePlaceSelected} 
            onClear={resetState}
            isLoading={isLoading} 
            disabled={isNavigating}
            initialValue={destination?.name}
        />
      </div>

      {!currentPosition && !geoError && (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center z-20">
            <CarIcon className="w-16 h-16 animate-pulse text-blue-400" />
            <p className="mt-4 text-lg">Obtendo sua localização...</p>
        </div>
      )}

      {geoError && (
        <div className="absolute inset-0 bg-red-900 bg-opacity-90 flex flex-col items-center justify-center z-20 p-4">
            <h2 className="text-xl font-bold">Erro de Localização</h2>
            <p className="mt-2 text-center">{geoError}</p>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
        {isNavigating && currentInstruction ? (
          <NavigationPanel instruction={currentInstruction} onStop={resetState} />
        ) : route ? (
          <RouteInfoPanel route={route} onStart={startNavigation} onCancel={resetState} />
        ) : null}
      </div>

      <div className="absolute top-28 right-4 z-10">
        <MapStyleToggle styles={MAP_STYLES} activeStyle={mapStyle} onStyleChange={setMapStyle} />
      </div>

    </main>
  );
}
