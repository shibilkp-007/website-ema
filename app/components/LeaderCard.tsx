'use client'

interface LeaderCardProps {
  title: string
  name: string
  desc: string
  img: string
}

function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

export default function LeaderCard({ title, name, desc, img }: LeaderCardProps) {
  return (
    <article className="rounded-2xl bg-white border border-light-outline-variant/30 shadow-md flex flex-col overflow-hidden w-full hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 ease-out cursor-pointer">

      {/* Photo */}
      {img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={img}
          alt={`Portrait of ${name}`}
          className="w-full object-cover object-top"
          style={{ height: '210px' }}
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
            const fallback = target.nextElementSibling as HTMLElement | null
            if (fallback) fallback.style.display = 'flex'
          }}
        />
      ) : null}

      {/* Initials avatar fallback */}
      <div
        className="w-full bg-light-primary-container items-center justify-center"
        style={{ display: img ? 'none' : 'flex', height: '210px' }}
        aria-hidden="true"
      >
        <span className="font-display font-bold text-5xl text-light-primary select-none">
          {getInitials(name)}
        </span>
      </div>

      {/* Info — name first, then position badge, then desc */}
      <div className="flex flex-col gap-gutter-xs p-4 border-t border-light-outline-variant/20">
        {/* Name */}
        <h2 className="font-headline font-bold text-title-md text-light-on-surface leading-tight">
          {name}
        </h2>

        {/* Position badge */}
        <span className="self-start px-3 py-0.5 rounded-full bg-light-primary text-white font-label text-label-sm whitespace-nowrap">
          {title}
        </span>

        {/* Divider */}
        <div className="border-t border-light-outline-variant/30 my-1" />

        {/* Description */}
        <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
          {desc}
        </p>
      </div>

    </article>
  )
}
