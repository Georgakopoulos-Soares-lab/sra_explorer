import type { ReactNode } from 'react'

export const TUTORIAL_VIDEO_ID = 'hn6kPPIDg3M'
export const TUTORIAL_VIDEO_URL = `https://youtu.be/${TUTORIAL_VIDEO_ID}`

/** The YouTube tutorial, embedded at 16:9 (privacy-enhanced youtube-nocookie domain). */
export default function TutorialVideo({ caption }: { caption?: ReactNode }) {
  return (
    <figure className="m-0">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-900 shadow-md ring-1 ring-slate-200">
        <iframe
          className="absolute inset-0 h-full w-full border-0"
          src={`https://www.youtube-nocookie.com/embed/${TUTORIAL_VIDEO_ID}?rel=0`}
          title="SRAscout tutorial video"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      {caption && <figcaption className="mt-2 text-sm text-gray-500">{caption}</figcaption>}
    </figure>
  )
}
