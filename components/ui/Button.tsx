import { cn } from "@/lib/utils";

interface ButtonProps {
    href: string;
    children: React.ReactNode;
    variant?: "primary" | "ghost";
    /** Opens in a new tab. Defaults to true for absolute http(s) links. */
    external?: boolean;
    className?: string;
}

export default function Button({
    href,
    children,
    variant = "primary",
    external,
    className,
}: ButtonProps) {
    const newTab = external ?? /^https?:\/\//.test(href);

    return (
        <a
            href={href}
            {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={cn(
                "group inline-flex min-h-12 items-center gap-3 px-7 py-3.5 text-base font-semibold tracking-tight transition-colors duration-300",
                variant === "primary"
                    ? "bg-bmw text-mist hover:bg-[#0a7bd0]"
                    : "border border-mist/30 text-mist hover:border-mist",
                className,
            )}
        >
            <span>{children}</span>
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
            {newTab && <span className="sr-only">(opens in a new tab)</span>}
        </a>
    );
}