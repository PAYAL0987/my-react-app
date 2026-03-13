import React from "react";

function Select({
    options,
    lebel,
    className,
    }, ref) {
        const id = useId()
    return (
        <div className='w-full'>
            {lable && <label htmlFor={id} className=''></label>}
            <Select
            {...props}
            id={id}
            ref={ref}
            className={'px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}'}
            >

                {options?.map((option) => (
                <option key={option} value={option}>
                    {option}
                </option>
            ))}
                
            </Select>
        </div>
    )
}

export default React.forwardRef(Select)