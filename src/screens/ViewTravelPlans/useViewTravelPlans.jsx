import { useTravelPlan } from "../../store/TravelPlanCtx";

export default function useViewTravelPlans() {
    const { travelPlans } = useTravelPlan();

    return {
        travelPlans
    }
}