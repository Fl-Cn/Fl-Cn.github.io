import InfoCard from "../components/common/InfoCard";
import { learningData } from "../data/learning";

export default function Learning() {
    return (
      <div>
        <h1>Learning</h1>
        <p> Some domains I have studied, at university or on my own.</p>
      
        <div className="learning-page">
          
            {learningData.map((item,index) => (
                <InfoCard key={item.title} data={item} index={index} />
            ))}
        </div>
        </div>
    );
}