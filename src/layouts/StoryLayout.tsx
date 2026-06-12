interface Props{
    children: React.ReactNode
}

export default function StoryLayout({ children }: Props){
    return (
        <div className="bg-zinc-950 min-h-screen text-zinc-100">
            <main className="max-w-4xl mx-auto px-6 py-12">
                {children}
            </main>
        </div>
    )
}