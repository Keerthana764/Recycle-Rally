import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { OpenStreetMapProvider } from 'leaflet-geosearch';
import 'leaflet/dist/leaflet.css';
import 'leaflet-defaulticon-compatibility';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import 'leaflet-geosearch/dist/geosearch.css';
import './map.css';

const MapWithSearch = () => {
    const navigate = useNavigate();
    const [position, setPosition] = useState([11.0168, 76.9558]); // Default position: Coimbatore
    const [searchValue, setSearchValue] = useState(''); // Input value
    const [showMarkers, setShowMarkers] = useState(false); // Control when to show the scrap shop markers
    const [mapAlert, setMapAlert] = useState('');

    // Waste scrap shop locations
    const scrapShops = [
        {
            name: 'Tharani Electronics Waste-Electronics Waste',
            position: [11.025532316147663, 76.96543711095988],
            address: 'No: 1A, Lala Mahal Road, PM Samy Colony, Gandhipuram, Tamil Nadu 641027',
        },
        {
            name: 'V.K.STEELS',
            position: [11.037834254045684, 77.00932340885122],
            address: 'Peelamedu Industrial Estate, Peelamedu, Gauthama Puri Nagar, Coimbatore, Tamil Nadu 641004',
        },
        {
            name: 'Annai Waste Paper Mart',
            position: [11.019316789488894, 77.01843737019868],
            address: 'Masakalipalayam Rd, Peelamedu, Lakshmipuram, Coimbatore, Tamil Nadu 641004',
        },
    ];

    // Create an instance of OpenStreetMapProvider for geocoding
    const provider = new OpenStreetMapProvider();

    // Function to handle searching and setting the new position
    const handleSearch = async (e) => {
        e.preventDefault();
        setMapAlert('');

        // Check if the user is searching for "waste scrap shops in Coimbatore"
        if (searchValue.toLowerCase() === 'waste scrap shops in coimbatore') {
            setPosition([11.0168, 76.9558]); // Center the map to Coimbatore
            setShowMarkers(true); // Show the waste scrap shop markers
        } else {
            // For other search queries, perform geocoding search
            const results = await provider.search({ query: searchValue });
            if (results && results.length > 0) {
                const { x, y } = results[0]; // Get the longitude (x) and latitude (y)
                setPosition([y, x]); // Set the new position to center the map
                setShowMarkers(false); // Hide the scrap shop markers for other searches
            } else {
                setMapAlert('Location not found. Try searching for a nearby city or click Coimbatore Scrap Shops.');
                setShowMarkers(false); // Hide the scrap shop markers if no search results
            }
        }
    };

    return (
        <div className="map-page">
            <div className="map-header">
                <h1>Search for Scrap Shops</h1>
                <button type="button" className="btn-secondary" onClick={() => navigate("/")}>
                    Back to Home
                </button>
            </div>
            <form onSubmit={handleSearch} className="map-search-form">
                <div className="map-search-box">
                    <input
                        type="text"
                        placeholder="Search location (e.g. Coimbatore)"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                    />
                    <button type="submit" className="btn-primary">
                        Search
                    </button>
                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                            setSearchValue('waste scrap shops in Coimbatore');
                            setPosition([11.0168, 76.9558]);
                            setShowMarkers(true);
                        }}
                    >
                        Coimbatore Scrap Shops
                    </button>
                </div>
            </form>

            {mapAlert && (
                <div className="alert-banner alert-warning" style={{ marginBottom: '16px', maxWidth: '780px', width: '100%' }} role="alert">
                    {mapAlert}
                </div>
            )}

            {/* Map Box */}
            <div className="map-container-wrap">
                <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%' }}>
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />

                    {/* Markers for waste scrap shops (only if searched for "waste scrap shops in Coimbatore") */}
                    {showMarkers &&
                        scrapShops.map((shop, index) => (
                            <Marker key={index} position={shop.position}>
                                <Popup>
                                    <strong>{shop.name}</strong> <br />
                                    {shop.address}
                                </Popup>
                            </Marker>
                        ))}

                    {/* Marker for searched location */}
                    {!showMarkers && (
                        <Marker position={position}>
                            <Popup>Selected location: {position.join(', ')}</Popup>
                        </Marker>
                    )}

                    {/* Update the map view when position changes */}
                    <MapUpdater position={position} />
                </MapContainer>
            </div>
        </div>
    );
};

// Custom hook to update map view when position changes
const MapUpdater = ({ position }) => {
    const map = useMap();
    useEffect(() => {
        map.setView(position, map.getZoom());
    }, [position, map]);

    return null;
};

export default MapWithSearch;
