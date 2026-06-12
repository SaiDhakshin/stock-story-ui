import CompanySearchForm from "../components/CompanySearchForm";
import StoryPage from "./StoryPage";

import { useResearch } from "../hooks/useResearch";

export default function ResearchPage(){
    const {loading, research, generate} = useResearch();

    return (
        <div>
            <h1>The Company that  u would like to hear about</h1>

            <CompanySearchForm onGenerate={generate}/>

            {loading && (<h2>Generating Research...</h2>)}

            {research && 
                    (<StoryPage
                    research={research}
                    />
                )
            }
        </div>
    )
}