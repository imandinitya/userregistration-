import React, {useReducer} from "react";
const initialState = {
    step: 1,
    formData: {
        name: "",
        email: "",
        username: "",
        password: "",
    },
    isSubmitted: false,
};

function reducer(state, action){
    switch (action,type){
        case "UPDATE_FIELD":
            return{
                ...state,
                formData: {
                    ...state.formData,
                    [action.field]: action.value,
                },
            };
    case "NEXT_STEP":
        return {
            ...state,
            step: state.step + 1,
        };
    case "PREVIOUS_STEP":
        return{
            ...state,
            step: state.step - 1,
        };
    case "SUBMIT_FORM":
        return{
            ...state,
            isSubmitted:true,
        };
    case "RESET_FORM":
        return initialState;
        default:
            return state;
    }
}

export default function MultistepForm(){
    const [state,dispatch]= useReducer(reducer, initialState);
    const{step, formData, isSubmitted} = state;

    if(isSubmitted){
        return(
            <div>
                <h2>from submitted successfully</h2>
                <button onClick={()=> dispatch({ type: "RESET_FORM"})}>RESET FORM</button>
            </div>
        );
    }
    return(
        <div>
            <h2>Step {step}</h2>
            {step === 1&& ( 
                <>
                <input
                    type = "text"
                    placeholder = "Name"
                    value = {formData.name}
                    onChange = {(e) => 
                        dispatch({
                            type: "UPDATE_FIELD",
                            field: "name",
                            value: e.target.value,
                            
                        })
                    }
                />

                <button onClick={() => dispatch({type: "NEXT_STEP"})}>Next</button>
                </>
            )}
            { step === 2 && (
                <>
                <input
                    type = "text"
                    placeholder = "Username"
                    value = {formData.username}
                    onChange = {(e) => 
                        dispatch({
                            type: "UPDATE_FIELD",
                            field: "username",
                            value: e.target.value,
                        })
                    }
                />
                <input
                    type = "password"
                    placeholder = "Password"
                    value = {formData.password}
                    onChange = {(e) =>
                        dispatch({
                            type: "UPDATE_FIELD",
                            field: "password",
                            value: e.target.value,
                        })
                    }
                />
                <button onClick={() => dispatch({type: "PREVIOUS_STEP"})}>Previous</button>
                <button onClick={() => dispatch({type: "NEXT_STEP"})}>Next</button>
                </>
            )}
            { step === 3 && (
                <>
                <h3>Review Your Information:</h3>
                <p>Name: {formData.name}</p>
                <p>Email: {formData.email}</p>
                <p>Username: {formData.username}</p>
                <button onClick={() => dispatch({type: "PREVIOUS_STEP"})}>back</button>
                <button onClick={() => dispatch({type: "SUBMIT_FORM"})}>Submit</button>
                </>

            )}
        </div>
    );
}