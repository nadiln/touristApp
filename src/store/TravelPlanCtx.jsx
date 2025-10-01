import constate from "constate";
import { useState } from "react";
import sampleData from "./sampleData";

export const [TravelPlanCtxProvider, useTravelPlan] = constate(()=>{
    const [travelPlans, setTravelPlans] = useState([...sampleData]);
    console.log("##### travelPlans in ctx", travelPlans);
    return {
        travelPlans,
        setTravelPlans
    }
})