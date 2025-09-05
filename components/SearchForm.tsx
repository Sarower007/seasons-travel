export default function SearchForm() {
  return (
    <form className="bg-white shadow-md rounded p-6 grid gap-4">
      <div>
        <label>Where do you want to go?</label>
        <select className="w-full border p-2">
          <option value="">Select Country</option>
          <option>Bangladesh</option>
          <option>Dubai</option>
          {/* Add as needed */}
        </select>
      </div>
      <div className="flex gap-2">
        <div className="flex-1">
          <label>Check-in</label>
          <input type="date" className="w-full border p-2" />
        </div>
        <div className="flex-1">
          <label>Check-out</label>
          <input type="date" className="w-full border p-2" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div>
          <label>Rooms</label>
          <select className="w-full border p-2">
            {[1,2,3].map(n => <option key={n}>{n}</option>)}
          </select>
        </div>
        <div>
          <label>Adults (12+ yrs)</label>
          <select className="w-full border p-2">
            {[1,2,3].map(n => <option key={n}>{n}</option>)}
          </select>
        </div>
        <div>
          <label>Children (3–11 yrs)</label>
          <select className="w-full border p-2">
            {[0,1,2].map(n => <option key={n}>{n}</option>)}
          </select>
        </div>
      </div>
      <button type="submit" className="mt-4 bg-blue-600 text-white p-2 rounded">
        Search Packages
      </button>
    </form>
  );
}
