import { useState } from 'react';

interface Props{
    onGenerate: (company: string, ticker: string) => void;
}

export default function CompanySearchForm({ onGenerate }: Props) {
    const [company, setCompany] = useState("")
    const [ticker, setTicker] = useState("")

    return (
        <div>
            <div className="mb-12">
            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">

                <h2 className="text-2xl text-red-50 font-semibold mb-6">
                Discover a Company Story
                </h2>

                <div className="text-4xl font-bold leading-relaxed mb-8">
                    How was
                <input
                    placeholder="Company Name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="
                    inline-block
                    w-80 
                    px-3
                    py-2
                    mx-2
                    border-b-2
                    border-[#118C4F]
                    text-[#118C4F]
                    bg-transparent
                    focus:outline-none
                    "
                />
                with ticker
                <input
                    placeholder="Ticker (e.g. LT.NS)"
                    value={ticker}
                    onChange={(e) => setTicker(e.target.value)}
                    className="
                    inline-block
                    w-32
                    px-3
                    py-2
                    mx-2
                    border-b-2
                    border-[#118C4F]
                    text-[#118C4F]
                    bg-transparent
                    focus:outline-none
                    "
                />
                built?
                </div>

                <button
                onClick={() => onGenerate(company, ticker)}
                className="
                    px-6
                    py-3
                    rounded-xl
                    bg-zinc-900
                    text-white
                    font-medium
                    hover:bg-zinc-800
                    transition
                    duration-200
                "
                >
                Generate Story
                </button>

            </div>
            </div>
        </div>
    )
}