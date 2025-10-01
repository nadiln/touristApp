import { Link } from 'react-router-dom';
import useViewTravelPlans from './useViewTravelPlans';
import TravelPlanCard from './TPCard';

function ViewTravelPlans() {

  const { travelPlans } = useViewTravelPlans();
  console.log("##### travel plans", travelPlans);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-3xl font-bold text-gray-900">My Travel Plans</h2>
        <Link
          to="/create"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Create New Plan
        </Link>
      </div>
      
      <div className="">
       { travelPlans.length === 0 ? (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-medium text-gray-900">
              0 Plans Found
            </h2>
          </div>
        </div>
       ):(
        
         travelPlans && travelPlans.map((plan) => (
            <TravelPlanCard key={plan.id} plan={plan} />
          ))
        
       )}
      </div>
    </div>
  );
}

export default ViewTravelPlans;