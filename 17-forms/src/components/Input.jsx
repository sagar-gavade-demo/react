import React from 'react'

export default function Input({ label, type, id, error, ...props }) {
    return (

        <div className="control no-margin">
            <label htmlFor={id}>{label}</label>
            <input id={id}
                type={type}
                name={type}
                {...props}
            />
            {error && <div className="control-error">{error}</div>}
        </div>

    )
}
