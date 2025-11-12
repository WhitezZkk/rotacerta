import { useState, useEffect } from 'react';

interface GeolocationState {
  position: GeolocationPosition | null;
  error: string | null;
}

export const useGeolocation = (): GeolocationState => {
  const [state, setState] = useState<GeolocationState>({
    position: null,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState(s => ({ ...s, error: 'Geolocalização não é suportada pelo seu navegador.' }));
      return;
    }

    const watcher = navigator.geolocation.watchPosition(
      (position) => {
        setState({ position, error: null });
      },
      (error) => {
        let errorMessage = 'Não foi possível obter a sua localização.';
        switch(error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Você negou a permissão para a geolocalização.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "A informação de localização não está disponível.";
            break;
          case error.TIMEOUT:
            errorMessage = "A requisição para obter a localização do usuário expirou.";
            break;
        }
        setState(s => ({ ...s, error: errorMessage }));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watcher);
    };
  }, []);

  return state;
};
