import InfoCard from "../components/common/InfoCard";
import { interestsData } from "../data/interests";


export default function Interests() {
    return (
      <div>
        <h1>Interests</h1>
        <p>Topics I follow and explore through papers, talks and other scientific communication.</p>
      
        <div className="interests-page">
          
            {interestsData.map((item,index) => (
                <InfoCard key={item.title} data={item} index={index} />
            ))}
        </div>
        </div>
    );
}