import { createContext, useContext, useState } from "react";

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState({
    message: "",
    type: "",
    show: false,
  });

  const showNotification = (message, type = "success") => {
    setNotification({ message, type, show: true });

    setTimeout(() => {
      setNotification({ message: "", type: "", show: false });
    }, 3000);
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}

      {notification.show && (
        <div
          className={`fixed top-5 right-5 px-4 py-3 rounded-lg text-white shadow-lg
          ${notification.type === "success" ? "bg-green-600" : "bg-red-600"}`}
        >
          {notification.message}
        </div>
      )}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);
