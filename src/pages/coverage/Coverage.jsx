









// import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import { useLoaderData } from "react-router";
// import { useRef } from "react";

// const Coverage = () => {
//   const position = [23.6850, 90.3563];
//   const warehouses = useLoaderData();
//   const mapRef = useRef(null);

//  const handleSearch = (e) => {
//   e.preventDefault();

//   const location = e.target.location.value.trim();

//   console.log("Location:", location);
//   console.log("Warehouses:", warehouses);

//   const district = warehouses.find(
//     (item) =>
//       item.district.toLowerCase() === location.toLowerCase()
//   );

//   console.log("Found:", district);

//   if (!district) {
//     alert("District not found!");
//     return;
//   }

//   const coord = [
//     Number(district.latitude),
//     Number(district.longitude),
//   ];

//   mapRef.current.flyTo(coord, 12);
// };

//   return (
//     <div className="mb-20">
//       {/* Heading */}
//       <div>
//         <h1 className="font-bold text-3xl mb-5">
//           We are available in 64 districts
//         </h1>
//       </div>

//       {/* Search Form */}
//       <div className="mb-5">
//         <form onSubmit={handleSearch}>
//           <div className="w-full max-w-2xl">
//             <div className="flex items-center bg-gray-100 rounded-full p-2">
//               {/* Search Icon */}
//               <svg
//                 className="w-5 h-5 ml-4 text-gray-500"
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
//                 />
//               </svg>

//               {/* Input */}
//               <input
//                 type="text"
//                 name="location"
//                 placeholder="Search district..."
//                 className="flex-1 bg-transparent outline-none px-3 text-gray-700"
//               />

//               {/* Button */}
//               <button
//                 type="submit"
//                 className="bg-lime-400 hover:bg-lime-500 text-black font-semibold px-8 py-4 rounded-full transition"
//               >
//                 Search
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>

//       {/* Map */}
//       <div className="border w-full h-[800px] rounded-xl overflow-hidden">
//         <MapContainer
//           center={position}
//           zoom={7}
//           scrollWheelZoom={true}
//           className="h-full w-full"
//           ref={mapRef}
//         >
//           <TileLayer
//             attribution="&copy; OpenStreetMap contributors"
//             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           />

//           {warehouses.map((house, index) => (
//             <Marker
//               key={index}
//               position={[
//                 Number(house.latitude),
//                 Number(house.longitude),
//               ]}
//             >
//               <Popup>
//                 <div>
//                   <strong>{house.district}</strong>
//                   <br />
//                   Service Areas:
//                   <br />
//                   {house.covered_area.join(", ")}
//                 </div>
//               </Popup>
//             </Marker>
//           ))}
//         </MapContainer>
//       </div>
//     </div>
//   );
// };

// export default Coverage;



import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";
import { useRef } from "react";

const Coverage = () => {
    const position = [23.6850, 90.3563];
    const warehouses = useLoaderData();
    const mapRef = useRef();
    // console.log(warehouses);

    const handleSearch = e =>{
      e.preventDefault();
      const location = e.target.location.value;
      const district = warehouses.find(c => c.district.toLowerCase().includes(location.toLowerCase()))
      
      if(district) {
        const coord = [district.latitude, district.longitude];
        console.log(district, coord)
        mapRef.current.flyTo(coord, 12);
      }

    }
    return (
        <div className="mb-20">

          <div>
            <h1 className="font-bold text-3xl mb-5 ">We are available in 64 districts</h1>
          </div>

          {/* Form  */}

          <div className="mb-5">

          <form onSubmit={handleSearch}>

             <div className="w-full max-w-2xl">
  <div className="flex items-center bg-gray-100 rounded-full p-2">
    
    {/* Search Icon */}
    <svg
      className="w-5 h-5 ml-4 text-gray-500"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
      />
    </svg>

    {/* Input */}
    <input
      type="text"
      placeholder="Search here"
      name= "location"
      className="flex-1 bg-transparent outline-none px-3 text-gray-700"
    />

    {/* Button */}
    <button className="bg-lime-400 hover:bg-lime-500 text-black font-semibold px-8 py-4 rounded-full transition">
      Search
    </button>

  </div>
</div>
          </form>
          </div>
          <div className="border w-full h-[800px]">

              <MapContainer center={position}
             zoom={13} 
             scrollWheelZoom={false}
             className="h-[800px]"
             ref={mapRef}
             >
                
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
    {
      warehouses.map((houses, index) => <Marker key={index} position={[houses.latitude, houses.longitude]}>
      <Popup>
       <strong>{houses.district} Services area : {houses.covered_area.join(' ,')}</strong>
      </Popup>
    </Marker> )
    }
    
  </MapContainer>
          </div>
            
        </div>
    );
};

export default Coverage;