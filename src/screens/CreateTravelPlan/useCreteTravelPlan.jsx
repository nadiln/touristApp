import { useForm, useFieldArray } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useTravelPlan } from '../../store/TravelPlanCtx';

export default function useCreateTravelPlan(mode, tripData = null, planId = null) {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { setTravelPlans } = useTravelPlan()

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
        watch,
        reset
    } = useForm({
        defaultValues: {
            title: mode === 'edit' && tripData ? tripData.title : '',
            description: mode === 'edit' && tripData ? tripData.description : '',
            location: mode === 'edit' && tripData ? tripData.location : '',
            duration: mode === 'edit' && tripData ? tripData.duration : '',
            imageUrl: mode === 'edit' && tripData ? tripData.imageUrl : '',
            date: mode === 'edit' && tripData ? tripData.date : '',
        }
    });


    const onSubmit = async (data) => {
        try {
            setIsSubmitting(true);
            

            if(mode === 'edit' && planId) {
                setTravelPlans((prev) => prev.map(plan => 
                    plan.id == planId ? { ...plan, ...data } : plan
                ));
                alert('Travel plan updated successfully!');
                navigate('/');
            } else {
                const travelPlanData = {
                    ...data,
                    id: Date.now().toString(), 
                    createdAt: new Date().toISOString(),
                    status: "Ongoing"
                };

                setTravelPlans((prev)=> [
                    ...prev,
                    travelPlanData
                ])
            }
            alert('Travel plan created successfully!');
            navigate('/');
            
        } catch (error) {
            console.error('Error creating travel plan:', error);
            alert('Error creating travel plan. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const onCancel = () => {
        reset();
        navigate('/');
    };

    // Form validation rules
    const validationRules = {
        title: {
            required: 'Trip name is required',
            minLength: {
                value: 3,
                message: 'Trip name must be at least 3 characters'
            },
            maxLength: {
                value: 100,
                message: 'Trip name must not exceed 100 characters'
            }
        },
        location: {
            required: 'Location is required',
            minLength: {
                value: 2,
                message: 'Location must be at least 2 characters'
            }
        },
        duration: {
            required: 'Duration is required',
            pattern: {
                value: /^\d+\s*(day|days|week|weeks|month|months)$/i,
                message: 'Duration must be in format like "5 days", "2 weeks", etc.'
            }
        },
        imageUrl: {
            required: 'Image URL is required',
            pattern: {
                value: /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i,
                message: 'Please enter a valid image URL (jpg, jpeg, png, gif, webp)'
            }
        },
        date: {
            required: 'Date is required',
            validate: (value) => {
                const selectedDate = new Date(value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return selectedDate >= today || 'Date cannot be in the past';
            }
        },
        description: {
            maxLength: {
                value: 500,
                message: 'Description must not exceed 500 characters'
            }
        }
    };

    return {
        register,
        handleSubmit: handleSubmit(onSubmit),
        errors,
        isSubmitting,
        onCancel,
        validationRules,
        watch
    };
}