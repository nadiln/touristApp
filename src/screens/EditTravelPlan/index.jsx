import { useParams } from 'react-router-dom';
import TravelPlanForm from "../../components/TravelPlanForm";
import { useTravelPlan } from "../../store/TravelPlanCtx";

function EditTravelPlan() {
  const { id } = useParams();
  const { travelPlans } = useTravelPlan();
  
  // Find the travel plan to edit
  const initialData = travelPlans.find(plan => plan.id == id);
  
  if (!initialData) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Travel Plan Not Found</h2>
          <p className="text-gray-600">The travel plan you're trying to edit doesn't exist.</p>
        </div>
      </div>
    );
  }

  return <TravelPlanForm mode="edit" initialData={initialData} planId={id} />;
}

export default EditTravelPlan;