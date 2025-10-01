import { Link } from "react-router-dom";
import TripListView from "./ListView";
import useDashboard from "./useDashboard";

function Dashboard() {

  const { filteredPlans: travelPlans, handleSearch } = useDashboard();

  return (
    <div className="flex flex-col space-y-8 min-w-full">
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="space-y-4">
          <div>
            <input
              onChange={handleSearch}
              type="text"
              placeholder="Search by title, destination, description, or activities..."
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <TripListView travelPlans={travelPlans} />
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-medium text-gray-900">{travelPlans.length} Plans Found</h2>
        </div>

        <div className="p-12 text-center">
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-500">
              No travel plans yet
            </h3>
            <p className="text-gray-400">Start planning your next adventure!</p>
            <Link
              to="/create"
              className="inline-flex items-center px-6 py-3 bg-green-500 text-white font-medium rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              Create Your First Plan
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
