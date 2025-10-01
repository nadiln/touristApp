import { Link } from "react-router-dom";
import useCreateTravelPlan from "./useCreteTravelPlan";
import TravelPlanForm from "../../components/TravelPlanForm";

function CreateTravelPlan() {
  return (
    <TravelPlanForm mode="create" />
  )
}

export default CreateTravelPlan;
