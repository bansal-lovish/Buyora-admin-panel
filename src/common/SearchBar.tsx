import { ChangeEvent, ReactNode } from "react";
import { Search } from "lucide-react";

type SearchBarProps = {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    icon?: ReactNode;
    className?: string;
    inputClassName?: string;
};

const SearchBar: React.FC<SearchBarProps> = ({
    value,
    onChange,
    placeholder = "Search...",
    icon,
    className = "",
    inputClassName = "",
}) => {
    return (
        <div className={`flex-1 relative ${className}`}>
            {/* Icon */}
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                {icon || <Search className="h-4 w-4" />}
            </span>

            {/* Input */}
            <input
                type="text"
                value={value}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    onChange(e.target.value)
                }
                placeholder={placeholder}
                className={`w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg 
        bg-shadedbackground focus:outline-none focus:ring-2 focus:ring-primary
        ${inputClassName}`}
            />
        </div>
    );
};

export default SearchBar;