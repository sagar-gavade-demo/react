import { forwardRef, useImperativeHandle } from "react"
import { createPortal } from "react-dom";
import { useRef } from "react";
import Button from "./Button";

const Modal = forwardRef(function Modal({ children }, ref) {
    const dialog = useRef();
    useImperativeHandle(ref, () => {
        return {
            open() {
                dialog.current.showModal();
            }
        }
    })

    return (
        createPortal(
            (<dialog
                ref={dialog}
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
               backdrop:bg-stone-900/90 p-6 rounded-md shadow-lg"
                
                >
                {children}
                <form method='dialog' className="mt-4 text-right">
                    <Button>Okay</Button>
                </form>
            </dialog>), document.getElementById("modal-root"))
    )
});

export default Modal;
