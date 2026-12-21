import React from 'react';

export const ToastContext = React.createContext();

function ToastProvider({ children }) {
  const [toasts, setToasts] = React.useState([])

  const addToast = React.useCallback((message, variant) => {
    const id = crypto.randomUUID()

    const newToast = {
      id: id,
      message: message,
      variant: variant,
      dismiss: () => {
        setToasts((toasts) => {
          const updatedToasts = toasts.filter((toast) => toast.id !== id);
          setToasts(updatedToasts)
        })
      }
    }
    const newToasts = [...toasts, newToast]
    setToasts(newToasts)
  }, [toasts, setToasts])

  return <ToastContext.Provider value={{ toasts, addToast }}>
    {children}
    </ToastContext.Provider>;
}

export default ToastProvider;
