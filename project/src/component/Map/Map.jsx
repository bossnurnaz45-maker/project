import { useEffect, useRef } from 'react';
import './Map.css';

const Map = ({ appeals = [], onMarkerClick, selectedId }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    let checkInterval = null;

    const getMarkerPreset = (status, selected = false) => {
      const basePresets = {
        'В работе': 'islands#orangeIcon',
        'Решено': 'islands#greenIcon',
        'Отклонено': 'islands#redIcon'
      };
      
      const preset = basePresets[status] || 'islands#grayIcon';
      return selected ? preset.replace('Icon', 'CircleDotIcon') : preset;
    };

    const updateMarkers = () => {
      if (!mapInstanceRef.current || !window.ymaps) return;

      markersRef.current.forEach(marker => {
        mapInstanceRef.current.geoObjects.remove(marker);
      });
      markersRef.current = [];

      appeals.forEach((appeal) => {
        const marker = new window.ymaps.Placemark(
          [appeal.longitude, appeal.latitude],
          {
            balloonContentHeader: `<div style="color: white; background-color: #2c3e50; padding: 10px; border-radius: 4px 4px 0 0;"><strong>ID: ${appeal.id}</strong></div>`,
            balloonContentBody: `
              <div style="color: white; background-color: #2c3e50; padding: 10px;">
                <strong>Категория:</strong> ${appeal.category}<br/>
                <strong>Адрес:</strong> ${appeal.address}<br/>
                <strong>Статус:</strong> ${appeal.status}
              </div>
            `,
            balloonContentFooter: `<div style="color: white; background-color: #2c3e50; padding: 10px; border-radius: 0 0 4px 4px;"><small>Дата: ${appeal.created_at}</small></div>`,
            hintContent: `Обращение #${appeal.id}`
          },
          {
            preset: getMarkerPreset(appeal.status, selectedId === appeal.id),
            draggable: false,
            balloonPanelMaxWidth: '300px'
          }
        );

        marker.events.add('click', () => {
          onMarkerClick(appeal);
        });

        mapInstanceRef.current.geoObjects.add(marker);
        markersRef.current.push(marker);
      });
    };

    const initMap = () => {
      if (!mapRef.current || mapInstanceRef.current) return;

      const center = appeals.length > 0 
        ? [appeals[0].longitude, appeals[0].latitude]
        : [63.6283, 53.2205];

      mapInstanceRef.current = new window.ymaps.Map(mapRef.current, {
        center: center,
        zoom: 13,
        controls: ['zoomControl', 'fullscreenControl']
      });

      updateMarkers();
    };

    if (window.ymaps) {
      window.ymaps.ready(initMap);
    } else {
      checkInterval = setInterval(() => {
        if (window.ymaps) {
          clearInterval(checkInterval);
          window.ymaps.ready(initMap);
        }
      }, 100);
    }

    if (mapInstanceRef.current && window.ymaps) {
      updateMarkers();
      
      if (appeals.length > 0) {
        mapInstanceRef.current.setCenter([appeals[0].longitude, appeals[0].latitude]);
      }
    }

    return () => {
      if (checkInterval) {
        clearInterval(checkInterval);
      }
      if (mapInstanceRef.current) {
        markersRef.current.forEach(marker => {
          mapInstanceRef.current.geoObjects.remove(marker);
        });
        mapInstanceRef.current.destroy();
        mapInstanceRef.current = null;
      }
    };
  }, [appeals, selectedId, onMarkerClick]);

  return (
    <div className="map-container">
      <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
      {!window.ymaps && (
        <div style={{ 
          position: 'absolute', 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)',
          zIndex: 1000,
          background: '#2c3e50',
          color: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
        }}>
          Загрузка карты...
        </div>
      )}
    </div>
  );
};

export default Map;
