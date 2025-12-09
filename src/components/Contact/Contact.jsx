import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// npm install react-leaflet leaflet  библиотека для отображения карты
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';

function Contact() {
    // Координаты центра района (широта, долгота)
    const center = [50.4501, 30.5234]; // пример: Киев

    return (

        <>
            <Breadcrumbs />
            <MapContainer
                center={center}
                zoom={13}
                scrollWheelZoom={false}
                className="w-full h-96 shadow-md z-0 mt-10">
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://www.carto.com/">CARTO</a>'

                // url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                // attribution="&copy; OpenStreetMap contributors"
                />
                <Marker position={center}>
                    <Popup>
                        Здесь ваш район или точка интереса.
                    </Popup>
                </Marker>
            </MapContainer>
        </>
    );
}

export default Contact;
