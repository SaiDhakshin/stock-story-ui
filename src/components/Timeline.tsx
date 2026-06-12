import type { TimelineItem } from "../types/research";

interface Props{
    items: TimelineItem[]
}

export default function Timeline({items}: Props){

    return (
        <div>
            <h2>Timeline</h2>

            {items.map((item) => (
                <div key={item.year}>
                    <strong>{item.year}</strong>

                    <p>{item.event}</p>
                </div>
            ))}
        </div>
    )
}