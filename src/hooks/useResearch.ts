import { useState } from "react";
import ResearchServiceApi from "../services/researchServices";
import type { ResearchResponse } from "../types/research";
import { researchMock } from "../mocks/research.mock";

export const useResearch = () => {
    const [loading, setLoading] = useState(false);

    const [research, setResearch] = useState<ResearchResponse | null>(null)

    const generate = async (company: string, ticker: string) => {
        try{
            setLoading(true);

            const result = await ResearchServiceApi.generateResearch(company, ticker);
            // console.log(company, ticker)
            // await new Promise(
            // (resolve) => setTimeout(resolve, 1500)
            // );

            // setResearch(researchMock)
            setResearch(result);
        } finally {
            setLoading(false)
        }
    }

    return {
        loading,
        research,
        generate
    }
}