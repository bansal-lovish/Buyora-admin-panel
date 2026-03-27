import * as React from "react";
import { ReactNode } from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import { useSpring, animated } from "@react-spring/web";
import { ModalCSS } from "./Modal-CSS";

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

interface ReusableModalProps {
    open: boolean;
    onClose: () => void;
    children: ReactNode;
    width?: number | string;
}

const ReusableModal: React.FC<ReusableModalProps> = ({ open, onClose, children, width = 600 }) => {
    return (
        <Modal
            open={open}
            onClose={onClose}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{ backdrop: { timeout: 300 } }}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}>
            <Fade in={open}>
                <Box sx={{ width, ...ModalCSS }}>{children}</Box>
            </Fade>
        </Modal>
    );
};

export default ReusableModal;