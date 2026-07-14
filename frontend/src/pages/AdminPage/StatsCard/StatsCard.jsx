import "./StatsCard.css";

function StatsCard({
    icon: Icon,
    title,
    value,
    color = "#FF385C",
}) {
    return (
        <article
            className="stats-card"
            style={{ "--accent": color }}
        >
            <div className="stats-icon">
                <Icon size={28} />
            </div>

            <div className="stats-content">
                <span className="stats-title">
                    {title}
                </span>

                <h2>{value}</h2>
            </div>
        </article>
    );
}

export default StatsCard;