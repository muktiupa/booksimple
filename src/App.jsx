import { useMemo, useState } from 'react';

const VEHICLES = [
  {
    id: 'tampo',
    type: 'Tampo',
    seats: '3-4 seater',
    driver: 'Bikash Nirola',
    baseFare: 80,
    perKm: 24,
    perMinuteWait: 3,
    eta: '5 min'
  },
  {
    id: 'bike',
    type: 'Bike',
    seats: '1 passenger',
    driver: 'Ramesh Karki',
    baseFare: 40,
    perKm: 16,
    perMinuteWait: 2,
    eta: '3 min'
  },
  {
    id: 'car',
    type: 'Car',
    seats: '4 seater',
    driver: 'Sita Rai',
    baseFare: 120,
    perKm: 30,
    perMinuteWait: 4,
    eta: '6 min'
  },
  {
    id: 'truck',
    type: 'Truck',
    seats: 'Goods carrier',
    driver: 'Hari Thapa',
    baseFare: 200,
    perKm: 50,
    perMinuteWait: 6,
    eta: '10 min'
  },
  {
    id: 'tuktuk',
    type: 'TukTuk',
    seats: '3 seater',
    driver: 'Anita Lama',
    baseFare: 70,
    perKm: 20,
    perMinuteWait: 3,
    eta: '4 min'
  }
];

function App() {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(VEHICLES[0].id);
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [distanceKm, setDistanceKm] = useState(4);
  const [waitingMin, setWaitingMin] = useState(0);

  const filteredVehicles = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return VEHICLES;
    return VEHICLES.filter((vehicle) => {
      const haystack = `${vehicle.type} ${vehicle.driver} ${vehicle.seats}`.toLowerCase();
      return haystack.includes(term);
    });
  }, [search]);

  const selectedVehicle = VEHICLES.find((vehicle) => vehicle.id === selectedId) || VEHICLES[0];

  const estimatedCost =
    selectedVehicle.baseFare +
    Number(distanceKm || 0) * selectedVehicle.perKm +
    Number(waitingMin || 0) * selectedVehicle.perMinuteWait;

  return (
    <main className="app-shell">
      <header>
        <p className="small-title">BookSimple</p>
        <h1>Book your vehicle in seconds</h1>
      </header>

      <section className="card">
        <label htmlFor="search" className="label">Search vehicle type</label>
        <input
          id="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="car, bike, tampo, truck..."
        />
      </section>

      <section className="card">
        <h2>Choose vehicle</h2>
        <div className="vehicle-list">
          {filteredVehicles.map((vehicle) => (
            <button
              key={vehicle.id}
              type="button"
              className={`vehicle-item ${vehicle.id === selectedVehicle.id ? 'active' : ''}`}
              onClick={() => setSelectedId(vehicle.id)}
            >
              <strong>{vehicle.type}</strong>
              <span>{vehicle.seats}</span>
              <span>ETA: {vehicle.eta}</span>
            </button>
          ))}
          {filteredVehicles.length === 0 && <p>No vehicle found.</p>}
        </div>
      </section>

      <section className="card profile">
        <h2>Vehicle profile</h2>
        <p><strong>Type:</strong> {selectedVehicle.type}</p>
        <p><strong>Seats:</strong> {selectedVehicle.seats}</p>
        <p><strong>Driver:</strong> {selectedVehicle.driver}</p>
      </section>

      <section className="card">
        <h2>Book now</h2>
        <div className="grid-2">
          <div>
            <label className="label" htmlFor="from">From</label>
            <input id="from" value={fromLocation} onChange={(event) => setFromLocation(event.target.value)} placeholder="Pickup location" />
          </div>
          <div>
            <label className="label" htmlFor="to">To</label>
            <input id="to" value={toLocation} onChange={(event) => setToLocation(event.target.value)} placeholder="Drop location" />
          </div>
        </div>

        <label className="label" htmlFor="distance">Distance (km)</label>
        <input
          id="distance"
          type="number"
          min="0"
          step="0.5"
          value={distanceKm}
          onChange={(event) => setDistanceKm(event.target.value)}
        />

        <label className="label" htmlFor="waiting">Waiting time (minutes)</label>
        <input
          id="waiting"
          type="number"
          min="0"
          value={waitingMin}
          onChange={(event) => setWaitingMin(event.target.value)}
        />

        <div className="price-box">
          <p>Total Estimated Cost</p>
          <h3>Rs. {estimatedCost.toFixed(0)}</h3>
          <small>
            Base {selectedVehicle.baseFare} + Distance {selectedVehicle.perKm}/km + Waiting{' '}
            {selectedVehicle.perMinuteWait}/min
          </small>
        </div>

        <button type="button" className="book-btn" disabled={!fromLocation || !toLocation}>
          Confirm Booking
        </button>
      </section>
    </main>
  );
}

export default App;
