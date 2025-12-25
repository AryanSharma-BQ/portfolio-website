export default function getPositionCircle(count, radius = 150) {
    const angleGap = (2 * Math.PI) / count;
    return Array.from({ length: count }).map((_, i) => {
        const angle = i * angleGap - Math.PI / 2;
        return {
            x: radius * Math.cos(angle),
            y: radius * Math.sin(angle),
        };
    });
}