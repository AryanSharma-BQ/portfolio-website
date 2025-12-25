export default function SkillCard({
    logo,
    title,
}) {
    return (
        <div
            className="group relative block w-20"
        >
            <div className="overflow-hidden rounded-2xl bg-secondary shadow-lg ring-1 ring-white/10">

                {/* Logo (always visible) */}
                <div className="flex h-20 items-center justify-center bg-secondary">
                    <img src={logo} alt={title} className="h-10 w-10" />
                </div>

                {/* Expanded content */}
                <div className="max-h-0 opacity-0 group-hover:max-h-96 group-hover:opacity-100 transition-all duration-300 ease-out">
                    <div className="p-4 text-left">
                        <h3 className="text-sm font-semibold text-text">
                            {title}
                        </h3>
                    </div>
                </div>

            </div>
        </div>
    )
}
