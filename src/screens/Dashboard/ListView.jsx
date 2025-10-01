import { Link } from 'react-router-dom';

export default function TripListView({ travelPlans }) {
    return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {travelPlans.map((plan) => (
      <Link 
        key={plan.id} 
        to={`/plans/${plan.id}`}
        className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer block"
      >
        <div className="flex justify-between items-center mb-2">
          <h2 className="font-bold text-lg text-black">{plan.title}</h2>
          <span className="text-sm text-green-600 bg-green-100 px-2 py-1 rounded-full">{plan.status}</span>
        </div>
        <p className="text-sm text-gray-400 mb-4">{plan.description}</p>
        <div className="grid grid-cols-3 text-sm text-gray-700 border-t pt-2">
          <div>
            <p className="font-medium">Trip on</p>
            <p>{plan.date}</p>
          </div>
          <div>
            <p className="font-medium">Location</p>
            <p>{plan.location}</p>
          </div>
          <div>
            <p className="font-medium">Duration</p>
            <p>{plan.duration}</p>
          </div>
        </div>
      </Link>

        ))}

    </div>
    )
}