import { ReactNode } from "react";

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: ReactNode;
    color?: string; // tailwind color (optional)
}

const StatsCard = ({
    title,
    value,
    icon,
    color = "primary",
}: StatsCardProps) => {
    return (
        <div className="bg-shadedbackground rounded-lg border border-gray-300 p-6">
            <div className="flex items-center justify-between">

                {/* Text Section */}
                <div>
                    <p className="text-sm font-medium text-gray-600">{title}</p>
                    <p className={`text-2xl font-bold text-${color}-500 mt-2`}>
                        {value}
                    </p>
                </div>

                {/* Icon Section */}
                <div className={`h-12 w-12 bg-${color}-50 rounded-lg flex items-center justify-center`}>
                    {icon}
                </div>
            </div>
        </div>
    );
};

export default StatsCard;