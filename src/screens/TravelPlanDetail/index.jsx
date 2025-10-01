import { use } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import useTripDetail from "./useTripDetail";
import ShareCard from "../../components/ShareCard";

const NO_IMAGE_URL = 'https://images.pexels.com/photos/269790/pexels-photo-269790.jpeg';

function TravelPlanDetail() {
  const { id } = useParams();
  const routerLocation = useLocation();
  
  const tripUrl = `${window.location.origin}${routerLocation.pathname}`;
  
  const { tripDetails, weatherData, handleDelete, handleEdit } = useTripDetail(id);
  
  const { id: tripId, title, imageUrl, description, date, location, duration, status } = tripDetails || {};
  const { weather, wind, main } = weatherData || {};
  const weatherDescription = weather?.[0]?.description || 'N/A';
  const windSpeed = wind?.speed ? `${wind.speed} km/h` : 'N/A';
  const temperature = main?.temp ? `${main.temp}ºC` : 'N/A';
  const feelsLike = main?.feels_like ? `feels like ${main.feels_like}` : '';
  console.log('####### image url ', imageUrl);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 font-sans">
      <h3 className="text-2xl font-bold text-blue-900">{title}</h3>
      <p className="text-gray-500 mb-4">{description}</p>

      
        <img
        src={imageUrl || NO_IMAGE_URL}
        alt="Ella Bridge"
        className="rounded-xl w-full h-auto mb-4 object-cover max-h-96"
      />
      
      <div className="my-4 ">
        <ShareCard tripUrl={tripUrl} tripTitle={title} />
      </div>

      <div className="flex gap-3 justify-end mb-6">
        <button onClick={handleEdit} className="flex items-center gap-1 text-gray-700 bg-gray-100 px-4 py-2 rounded-md text-sm hover:bg-gray-200">
          Edit
        </button>
        <button onClick={handleDelete} className="flex items-center gap-1 text-red-600 bg-red-50 px-4 py-2 rounded-md text-sm hover:bg-red-100">
          Delete
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 bg-white shadow-lg rounded-lg p-4 mb-6 text-sm text-gray-800">
        <div>
          <p className="text-gray-500">Trip Duration</p>
          <p className="font-bold text-lg">{duration}</p>
        </div>
        <div>
          <p className="text-gray-500">Trip on</p>
          <p className="font-bold text-lg">{date}</p>
        </div>
        <div>
          <p className="text-gray-500">Weather in {location}</p>
          <p className="font-bold text-lg">{weatherDescription}</p>
        </div>
        <div>
          <p className="text-gray-500">Wind speed in {location}</p>
          <p className="font-bold text-lg">{windSpeed}</p>
        </div>
        <div>
          <p className="text-gray-500">Temperature in {location}</p>
          <p className="font-bold text-lg">{temperature}</p>
          <p className="text-xs text-gray-400">{feelsLike}</p>
        </div>
      </div>

      <p className="text-gray-700 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default TravelPlanDetail;
