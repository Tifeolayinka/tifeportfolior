/** Content that rises in as it scrolls into view (CSS only; visible without JavaScript). */
export function Reveal({
    children,
    className = "",
    as: Tag = "div",
}: {
    children: React.ReactNode;
    className?: string;
    as?: "div" | "section" | "figure" | "article";
}) {
    return <Tag className={`reveal ${className}`}>{children}</Tag>;
}
