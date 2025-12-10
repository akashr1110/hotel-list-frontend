import { useLocation } from "react-router-dom";

const Navbar = ({ search, setSearch }) => {
    const location = useLocation();

  return (
    <nav className="bg-blue-400 p-4 shadow-md sticky top-0 z-50">
      <div className="flex mx-auto justify-between items-center">
        <h1 className="text-white text-2xl font-bold">TravelStay</h1>
       {location.pathname === "/" && (
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="p-3 text-base rounded-md bg-white focus:outline-none w-1/3"
          />
        )}
      </div>
    </nav>
  );
};

export default Navbar;
