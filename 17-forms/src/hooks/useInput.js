import { useState } from "react";
// import { isEmail, isNotEmpty, hasMinLength, isEqualsToOtherValue } from "../util/validation";

export function useInput(defaultValue, validationFn) {
    const [enteredValue, setEnterValue] = useState(defaultValue);
    const [didEdit, setDidEdit] = useState(defaultValue);

    function handleEdit() {
        setDidEdit(true);
    }

    function handleValueChange(event) {
        setEnterValue(event.target.value);
        setDidEdit(false);
    }

    const error = enteredValue && validationFn(enteredValue) ;

    return {
        enteredValue,
        handleEdit,
        handleValueChange,
        hasError: didEdit && error
    };
}