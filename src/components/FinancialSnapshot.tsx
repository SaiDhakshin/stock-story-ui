import type { Financials } from "../types/research";

interface Props{
    financials: Financials
}

export default function FinancialSnapshot({ financials }: Props){

    return (
        <div>
            <h2>Financial Snapshot</h2>

            <p>
                Sector:
                {financials.sector}
            </p>

            <p>
                Industry:
                {financials.industry}
            </p>

            <p>
                PE Ratio:
                {financials.pe_ratio}
            </p>

            <p>
                Market Cap:
                {financials.market_cap}
            </p>
        </div>
    )
}