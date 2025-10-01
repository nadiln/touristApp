import { Link } from "react-router-dom";

export default function TravelPlanCard({ plan }) {
    return (
         <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-gray-900 flex-1 pr-4">{plan.title}</h3>
              <div className="flex gap-1">
                <Link
                  to={`/plans/${plan.id}`}
                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  View
                </Link>
                <Link
                  to="/edit/1"
                  className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  Edit
                </Link>
                <button
                  className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Location</span>
                <span className="text-sm text-blue-600 font-medium">{plan.location}</span>
              </div>
               <div className="mt-4 p-3 bg-gray-50 rounded border-l-4 border-blue-500">
                <p className="text-sm text-gray-700 line-clamp-3">{plan.description}</p>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Duration</span>
                <span className="text-sm text-gray-900">{plan.duration}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500">Trip on</span>
                <span className="text-sm text-gray-900 text-right">
                  {plan.date}
                </span>
              </div>
          
            </div>
          </div>
        </div>
    )
}