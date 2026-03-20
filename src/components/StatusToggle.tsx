import useToggle from "../hooks/useToggle";

const StatusToggle = () => {
  const { value: isOnline, toggleValue } = useToggle(false);

  return (
    <div className="p-4">
      <button
        onClick={toggleValue}
        className={`text-white px-4 py-2 ${
          isOnline ? "bg-green-500" : "bg-red-500"
        }`}
      >
        {isOnline ? "En Línea" : "Desconectado"}
      </button>
    </div>
  );
};

export default StatusToggle;