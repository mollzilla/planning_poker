const Card: React.FC<{ value: number | string }> = ({ value }) => {
    return (
        <div className="card">
            <h2>{value}</h2>
        </div>
    );
};

export default Card;