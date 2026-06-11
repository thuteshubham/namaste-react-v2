
const styleCard = {
    backgroundColor: "#723939",
    padding: "10px",
    borderRadius: "5px",
    width: "200px",
    textAlign: "center",
    margin: "10px"
}

export const ShimmerCard= () =>{
    return (
        <div className="shimmer-wrapper" style= {styleCard}>
            <div className="shimmer-card"></div>
            <div className="shimmer-card"></div>
            <div className="shimmer-card"></div>
            <div className="shimmer-card"></div>
            <div className="shimmer-card"></div>
        </div>
    )
}