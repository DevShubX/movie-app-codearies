import React from 'react'

const Skeleton = ({
    className = "",
    ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
    return (
        <div
            className={`animate-pulse rounded-md bg-gray-400 ${className}`}
            {...props}
        />
    )
}

export default Skeleton