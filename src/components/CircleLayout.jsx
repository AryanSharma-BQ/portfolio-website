import getPositionCircle from "../position";

export default function CircleLayout({ center, items }) {
    if (!items || items.length === 0) {
        return (
            <div className="relative w-125 h-125 mx-auto flex items-center justify-center">
                {center}
            </div>
        );
    }

    const positions = getPositionCircle(items.length, 200);

    return (
        <div className="relative w-125 h-125 mx-auto">
            <div className="absolute top-1/2 left-1/2 
                            -translate-x-1/2 -translate-y-1/2 z-0">
                {center}
            </div>

            {items.map((Item, idx) => {
                const pos = positions[idx];

                return (
                    <div
                        key={idx}
                        className="absolute top-1/2 left-1/2 transition-all duration-500"
                        style={{
                            transform: `translate(${pos.x - 40}px, ${pos.y - 40}px)`
                        }}
                    >
                        {Item}
                    </div>
                );
            })}
        </div>
    );
}
