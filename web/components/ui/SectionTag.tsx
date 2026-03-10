// components/ui/SectionTag.tsx
interface Props {
    children: string
}

export default function SectionTag({ children }: Props) {
    return (
        <div className="flex items-center gap-3 mb-4">
            <span
                className="text-[10px] tracking-[4px] uppercase"
                style={{ color: '#7fb3c8', fontFamily: 'var(--font-heading)' }}
            >
                {children}
            </span>
            <div
                className="h-[1px] w-16 flex-shrink-0"
                style={{ background: 'linear-gradient(90deg, rgba(201,147,58,0.6), transparent)' }}
            />
        </div>
    )
}
