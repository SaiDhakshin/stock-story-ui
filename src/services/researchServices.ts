import api from "./api";
import type { ResearchResponse } from "../types/research";

class ResearchServiceApi{

    async generateResearch(company: string,  ticker: string): Promise<ResearchResponse>{
        const response =  await api.post<ResearchResponse>("/research", { company, ticker });

        return response
    }
}

export default new ResearchServiceApi();