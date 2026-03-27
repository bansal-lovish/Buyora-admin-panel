import * as React from "react";
import { FC } from "react";
import { Modal, Box, IconButton } from "@mui/material";
import { X, Trash2 } from "lucide-react";
import { useSpring, animated } from "@react-spring/web";
import { ModalCSS } from "./Modal-CSS";

interface DeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void | Promise<void>;
    title?: string;
    message?: string;
    loading?: boolean;
}
interface FadeProps {
    children: React.ReactElement;
    in?: boolean;
    onClick?: () => void;
    onEnter?: () => void;
    onExited?: () => void;
}

const Fade = React.forwardRef<HTMLDivElement, FadeProps>(function Fade(props, ref) {
    const { children, in: open, onEnter, onExited, ...other } = props;

    const style = useSpring({
        from: { opacity: 0, transform: "scale(0.95)" },
        to: { opacity: open ? 1 : 0, transform: open ? "scale(1)" : "scale(0.95)" },
        onStart: () => open && onEnter?.(),
        onRest: () => !open && onExited?.(),
    });

    return (
        <animated.div ref={ref} style={style} {...other}>
            {children}
        </animated.div>
    );
});

const DeleteModal: FC<DeleteModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    message = "Are you sure you want to delete this item?",
    loading = false,
}) => {


    return (
        <Modal open={isOpen} onClose={onClose} sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }}>
            <Fade in={isOpen}>
                <Box
                    sx={{
                        ...ModalCSS,
                        width: 400,
                    }}
                >
                    {/* Close Button */}


                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-in fade-in zoom-in-95">

                        {/* Close Button */}
                        <IconButton
                            onClick={onClose}
                            sx={{ position: "absolute", top: 8, right: 8 }}>
                            <X size={18} />
                        </IconButton>

                        {/* Icon + Title */}
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 rounded-full bg-red-100">
                                <Trash2 className="text-red-600" size={20} />
                            </div>
                            <h2 className="text-lg font-semibold text-gray-800">Delete Confirmation</h2>
                        </div>

                        {/* Message */}
                        <p className="text-sm text-gray-600 mb-6">{message}</p>

                        {/* Actions */}
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={onClose}
                                className="px-4 py-2 rounded-lg border text-gray-700 hover:bg-gray-100 transition"
                                disabled={loading}
                            >
                                Cancel
                            </button>

                            <button
                                onClick={onConfirm}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition disabled:opacity-50"
                                disabled={loading}
                            >
                                <Trash2 size={16} />
                                {loading ? "Deleting..." : "Delete"}
                            </button>
                        </div>
                    </div>
                </Box>
            </Fade>
        </Modal>
    );
};

export default DeleteModal;