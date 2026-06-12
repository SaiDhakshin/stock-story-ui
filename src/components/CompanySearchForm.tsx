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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

                <input
                    placeholder="Company Name (e.g. Larsen & Toubro)"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    border
                    border-stone-300
                    bg-stone-50
                    focus:outline-none
                    focus:ring-2
                    focus:ring-stone-400
                    "
                />

                <input
                    placeholder="Ticker (e.g. LT.NS)"
                    value={ticker}
                    onChange={(e) => setTicker(e.target.value)}
                    className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    border
                    border-stone-300
                    bg-stone-50
                    focus:outline-none
                    focus:ring-2
                    focus:ring-stone-400
                    "
                />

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