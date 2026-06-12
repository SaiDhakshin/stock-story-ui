import ReactMarkdown from "react-markdown";

interface Props{
    title: string,
    content: string
}

export default function MarkdownSection({ title, content }: Props){

    return(
        <section>
            <h2>{title}</h2>

            <ReactMarkdown>
                {content}
            </ReactMarkdown>
        </section>
    )
}