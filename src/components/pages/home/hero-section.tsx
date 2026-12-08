import {
  DailyDevIcon,
  EmailIcon,
  GithubIcon,
  LinkedinIcon,
} from '~/components/icons'
import { Button } from '~/components/ui/button'
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '~/components/ui/tooltip'
import { SOCIAL_LINKS } from '~/lib/constant'

const socialLinks = [
  {
    name: 'Gmail',
    href: SOCIAL_LINKS.email,
    icon: EmailIcon,
  },
  {
    name: 'Daily Dev',
    href: SOCIAL_LINKS.dailyDev,
    icon: DailyDevIcon,
  },
  {
    name: 'GitHub',
    href: SOCIAL_LINKS.github,
    icon: GithubIcon,
  },
  {
    name: 'LinkedIn',
    href: SOCIAL_LINKS.linkedin,
    icon: LinkedinIcon,
  },
]

export function HeroSection() {

  return (
    <section id="hero" className="space-y-8 mt-7 md:mt-14">
      <div className="space-y-4">
        <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
          Software Engineer · Explorer · Curious mind
        </p>

        <h1 className="text-5xl font-luckiest-guy tracking-wide sm:text-6xl">
          M. <span className="text-emerald-500">Fakhar</span>
          <span> Sultan</span>
        </h1>

        <p className="max-w-2xl text-2xl leading-relaxed">
          Software engineer exploring code, systems, and the ideas behind them.
        </p>
      </div>
      <div className="flex gap-2">
        <TooltipProvider delay={1}>
          {socialLinks.map((link) => (
            <Tooltip key={link.name}>
              <TooltipTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon-lg"
                    render={
                      <a
                        href={
                          link.name === 'Gmail'
                            ? `mailto:${link.href}`
                            : link.href
                        }
                        target="_blank"
                      />
                    }
                  />
                }
              >
                <link.icon />
              </TooltipTrigger>
              <TooltipPopup className="text-sm">{link.name}</TooltipPopup>
            </Tooltip>
          ))}
        </TooltipProvider>
      </div>
    </section>
  )
}
