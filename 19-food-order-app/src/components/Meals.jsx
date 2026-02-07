import { useState, useEffect } from "react";
import MealItem from "./MealItem";
import useHttp from "../hooks/useHttp";
import Error from "./Error";

const reqConfig = {}
export default function Meals() {

    const {
        data : loadedMeals,
        loading,
        error
    } = useHttp("http://localhost:3000/meals", reqConfig, []);

    if(loading){
        return (<div className="center"><h2>Fetching data ...</h2></div>);
    }

    if(error){
        return <Error title="Failed to load meals" message={error}/>
    }

    return (
        <ul id="meals">
            {loadedMeals.map((meal) =>
            (
                <MealItem key={meal.id} meal={meal}/>
            )
            )}
        </ul>
    )
}
