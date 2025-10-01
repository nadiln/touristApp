import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTravelPlan } from "../../store/TravelPlanCtx";
import apiClient from "../../api";

export default function useTripDetail(id) {

    const navigate = useNavigate();
    const { travelPlans, setTravelPlans } = useTravelPlan();
    const [weatherData, setWeatherData] = useState(undefined);

    const tripDetails = travelPlans.find(plan => plan.id == id);
    console.log("##### tripDetails", tripDetails);
    const fetchWeatherData = async (location) => {
        try {
            const location = tripDetails?.location || 'Colombo';
            const response = await apiClient(
                `weather?q=${location}&units=metric`,
                'GET'
            )
            setWeatherData(response);
            
        } catch (error) {
            console.error('Error fetching weather data:', error);
        }
    }
    useEffect(() => {
        (async () => {
            await fetchWeatherData();
        })();
    }, []);

    const handleDelete = () => {
        if(window.confirm("Are you sure you want to delete this travel plan?")){
            setTravelPlans((prev)=> prev.filter(plan => plan.id !== Number(id)))
            alert("Travel plan deleted successfully!");
            navigate('/');
        }
    }

    const handleEdit = () => {
        navigate(`/edit/${id}`);
    }

    return {
        tripDetails,
        weatherData,
        handleDelete,
        handleEdit
    }


}