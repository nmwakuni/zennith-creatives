# Zennith Creatives

The website of Zennith Creatives, a software studio in Mombasa. It shows what we
have built, says what we do, and lets people reach us on WhatsApp or by email.

The page is coloured by the sun over Mombasa. Its height and direction, worked
out from the time of day, set the background, the text colour and the way the
shadows fall. A slider on the home page moves it through the day.

## Pages

| Address | What is there |
| --- | --- |
| `/` | Who we are, and a selection of our work |
| `/work` | Every project, grouped by trade. The live ones have links, or say who uses them, and the rest say "Still being built" |
| `/work/horizon-hunt-safaris`, `/work/footloose-adventures` | A closer look at each live site |
| `/services` | What we do |
| `/about` | About the studio |
| `/contact` | WhatsApp, email, and a box for writing a first message |

Every page is built ahead of time, so there is no database or server code. The
message box opens WhatsApp or the visitor's email app with the text filled in.
Nothing is sent until they press send there.

## Running it

It needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # also checks the types
npm start        # serves the last build
```

There is nothing to set in an `.env` file.

## Changing things

| To change | Edit |
| --- | --- |
| Phone number, email, web address, menu links | `lib/constants.ts` |
| Projects, and the pages about the live ones | `data/work.ts`, with pictures in `public/work` |
| The words on a page | That page in `app/`, and `components/home` for the home page |
| How the sun colours the page | `lib/sun.ts`, kept up to date by `components/site/LiveSky.tsx` |
| How shadows are drawn | `components/site/sky.module.css` |
| Fonts | `app/layout.tsx` |

**When a project goes live**, do all of this in `data/work.ts`:

1. Give it a `slug`, `url`, `domain`, `picture` and `phonePicture`. For the types
   to allow that, take `: Project` off its name and end it with
   `satisfies Project & { phonePicture: Picture }`, as `horizonHunt` does.
2. Move it from `upcomingWork` to `liveSites`. CVCraft is not in that list, so
   add it to `liveSites`, then take its `<article>` out of `UpcomingWork` in
   `components/home/Work.tsx` and its `CvPages` out of `app/work/page.tsx`.
3. Add it to `caseStudies`. The work page links to that page, so without an entry
   the link leads nowhere.

One that only its own staff can open, like Brixa HMIS, gets `inUse` instead: who
uses it, in a few words. It has no link and no page of its own. Take it out of
`upcomingWork`, and give it an `<article>` in `LiveWork` in
`components/home/Work.tsx`, like the one Brixa HMIS has.

Then update how many are live and how many are on the way. That is said in words
in `app/work/page.tsx` (twice), `app/about/page.tsx`, `components/home/SkyHero.tsx`
and `components/home/Work.tsx`.

`skyAt` in `lib/sun.ts` has to stay self-contained. The layout also puts its
source in the page as a script, so that the right colours are there from the
first paint.

## Built with

Next.js 16, React 19, TypeScript and Tailwind CSS 3.

## License

ISC
