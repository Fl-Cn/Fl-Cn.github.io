import InfoCard from "../components/common/InfoCard";
import { hobbiesData } from "../data/hobbies";


export default function Hobbies() {
    return (
      <div>
        <h1>Hobbies</h1>
        <p>Things I do and enjoy outside of study and work. </p>
      
        <div className="hobbies-page">
          
            {hobbiesData.map((item,index) => (
                <InfoCard key={item.title} data={item} index={index} />
            ))}
        </div>
        </div>
    );
}