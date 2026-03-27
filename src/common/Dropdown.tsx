import { useState, useRef, useEffect, ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { MoreHorizontal } from "lucide-react";

type DropdownItem = {
    label: string;
    value?: string;
    onClick?: () => void;
    icon?: ReactNode;
    disabled?: boolean;
};

type DropdownProps = {
    placeholder?: string;
    items: DropdownItem[];
    className?: string;
};

const Dropdown: React.FC<DropdownProps> = ({ placeholder = "Select option", items, className }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const dropdownRef = useRef<HTMLDivElement | null>(null);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className={`relative inline-block ${className || 'w-36'}`} ref={dropdownRef}>
            {/* Button */}
            <button
                onClick={toggleDropdown}
                className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-shadedbackground px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary">

                <span className="text-gray-600">{placeholder}</span>

                {isOpen ? <ChevronUp className="h-4 w-4 transform transition-transform duration-200" /> : <ChevronDown className="h-4 w-4 transform transition-transform duration-200" />}
            </button>

            {/* Dropdown */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 z-[9998] bg-black bg-opacity-0"
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsOpen(false);
                        }}
                    />
                    <div className="absolute z-[9999] mt-2 w-full rounded-md border bg-white shadow-lg backdrop-blur-sm">
                        <div className="p-1">
                            {items.map((item, index) => (
                                <button
                                    key={index}
                                    disabled={item.disabled}
                                    onClick={() => {
                                        if (!item.disabled) {
                                            item.onClick?.();
                                            setIsOpen(false);
                                        }
                                    }}
                                    className={`flex w-full items-center gap-2 px-4 py-2 text-sm text-left
                                ${item.disabled ? "cursor-not-allowed text-gray-400" : "hover:bg-primary hover:border rounded hover:text-white "}`}>
                                    {item.icon && (
                                        <span className="text-sm h-5 w-5 flex items-center justify-center">{item.icon}</span>
                                    )}
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Dropdown;







type ActionItem = {
    label: string;
    onClick?: () => void;
    icon?: ReactNode;
    className?: string; // custom styling
};

type ActionDropdownProps = {
    actions: ActionItem[];
};

const ActionDropdown: React.FC<ActionDropdownProps> = ({ actions }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement | null>(null);

    const toggleDropdown = () => setIsOpen((prev) => !prev);

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Trigger */}
            <button
                onClick={toggleDropdown}
                className="p-1 rounded-full hover:bg-gray-100"
            >
                <MoreHorizontal className="h-4 w-4 text-gray-600" />
            </button>

            {/* Dropdown */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 z-[9998] bg-black bg-opacity-0"
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsOpen(false);
                        }}
                    />
                    <div
                        className="absolute right-0 mt-2 w-40 
                 bg-white backdrop-blur-sm
                 rounded-xl shadow-lg border border-gray-200 
                 z-[9999]"
                    >
                        <div className="p-1">
                            {actions.map((action, index) => {
                                const isFirst = index === 0;
                                const isLast = index === actions.length - 1;

                                return (
                                    <button
                                        key={index}
                                        onClick={() => {
                                            action.onClick?.();
                                            setIsOpen(false);
                                        }}
                                        className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 mb-1
                                ${isFirst ? "rounded-t-xl" : ""}
                                ${isLast ? "rounded-b-xl mb-0" : ""}
                                ${action.className || "hover:bg-gray-100"}
                              `}
                                    >
                                        {action.icon}
                                        <span>{action.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export { ActionDropdown };
