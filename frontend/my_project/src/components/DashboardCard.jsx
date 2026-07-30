function DashboardCard({
  title,
  value,
  icon,
  bg = "bg-white",
  text = "text-black",
}) {
  return (
    <div
      className={`${bg} ${text} rounded-2xl shadow-lg p-6 hover:scale-105 transition duration-300`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-lg">{title}</p>

          <h2 className="text-3xl font-bold mt-3">
            {value}
          </h2>
        </div>

        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
}

export default DashboardCard;