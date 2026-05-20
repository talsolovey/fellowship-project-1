import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

// generic hook to manage localStorage given a key and initial value
// returns a tuple with the value and a function to set the value in localStorage
export function useLocalStorage<T>(key: string, initialValue: T): [T, Dispatch<SetStateAction<T>>] {
    // useState to manage the value in localStorage
    const [value, setValue] = useState<T>(() => { 
        try {
            const item = localStorage.getItem(key); // get item from localStorage
            return item ? JSON.parse(item) : initialValue; // parse item if it exists, otherwise return initial value
        } catch (error) {
            console.error(error);
            return initialValue;
        }
    });

    // set item in localStorage when value changes
    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(error);
        }
    }, [key, value]); // run effect when key or value changes

    return [value, setValue] as [T, Dispatch<SetStateAction<T>>]; // allows to setValue to also accept a function
}