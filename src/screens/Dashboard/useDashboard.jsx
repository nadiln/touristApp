import { useState } from "react";
import { useTravelPlan } from "../../store/TravelPlanCtx";

export default function useDashboard(){
    const { travelPlans } = useTravelPlan();
    const [filteredPlans, setFilteredPlans] = useState([...travelPlans]);


    const handleSearch = (e) => {
        const query = e.target.value.toLowerCase();
        setFilteredPlans(travelPlans.filter((plan) =>
            plan.title.toLowerCase().includes(query) ||
            plan.location.toLowerCase().includes(query) ||
            plan.description.toLowerCase().includes(query)
        ));
        console.log("##### filteredPlans", filteredPlans);
    }

    return { filteredPlans, handleSearch };
}