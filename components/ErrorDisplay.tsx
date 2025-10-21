
import React from 'react';

interface ErrorDisplayProps {
    message: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
    if (!message) return null;

    return (
        <div className="max-w-2xl mx-auto my-4 p-4 bg-red-500/50 border border-red-500 rounded-lg text-white text-center">
            <p>{message}</p>
        </div>
    );
};
