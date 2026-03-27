import { ReactNode } from "react";

type HeaderAction = {
    label: string;
    onClick?: () => void;
    icon?: ReactNode;
    className?: string;
};

type PageHeaderProps = {
    title: string;
    subtitle?: string;
    actions?: HeaderAction[]; // optional & multiple
};

const PageHeader: React.FC<PageHeaderProps> = ({
    title,
    subtitle,
    actions = [],
}) => {
    return (
        <div className="flex justify-between items-center">
            {/* Left Section */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
                {subtitle && (
                    <p className="text-gray-600 mt-2">{subtitle}</p>
                )}
            </div>

            {/* Right Section (Buttons) */}
            {actions.length > 0 && (
                <div className="flex items-center gap-2">
                    {actions.map((action, index) => (
                        <button
                            key={index}
                            onClick={action.onClick}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors
                                ${action.className || "bg-blue-600 text-white hover:bg-blue-700"}
                            `}
                        >
                            {action.icon && <span>{action.icon}</span>}
                            <span>{action.label}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PageHeader;


// Without Button
{/* <PageHeader
  title="Users"
  subtitle="Manage user accounts and permissions"
/> */}

// with button 
{/* <PageHeader
  title="Users"
  subtitle="Manage user accounts and permissions"
  actions={[
    {
      label: "Add User",
      icon: <Plus className="h-4 w-4" />,
      onClick: () => console.log("Add User"),
    },
  ]}
/> */}