export default function ProjectCard({
    logo,
    video,
    title,
    description,
    href,
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block w-20 hover:w-80 transition-all duration-300 ease-out"
        >
            <div className="overflow-hidden rounded-2xl bg-secondary shadow-lg ring-1 ring-white/10">

                <div className="flex h-20 items-center justify-center bg-secondary">
                    <img src={logo} alt={title} className="h-10 w-10" />
                </div>

                <div className="max-h-0 opacity-0 group-hover:max-h-96 group-hover:opacity-100 transition-all duration-300 ease-out">
                    <video
                        src={video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="h-40 w-full object-cover"
                    />

                    <div className="p-4 text-left">
                        <h3 className="text-sm font-semibold text-text">
                            {title}
                        </h3>
                        <p className="mt-1 text-xs text-text">
                            {description}
                        </p>
                    </div>
                </div>

            </div>
        </a>
    )
}
