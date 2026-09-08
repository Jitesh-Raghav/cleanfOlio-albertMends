import { Dock, DockIcon } from "@/components/magicui/dock";
import GlassSurface from "@/components/glass-surface";
import { ModeToggle } from "@/components/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="navbar-shell pointer-events-none fixed bottom-4 left-1/2 z-[1000] flex h-16 w-max -translate-x-1/2">
      <GlassSurface
        width="auto"
        height={64}
        borderRadius={32}
        backgroundOpacity={0.06}
        saturation={1.4}
        brightness={60}
        opacity={0.9}a
        blur={11}
        displace={0.5}
        distortionScale={-180}
        redOffset={0}
        greenOffset={10}
        blueOffset={20}
        className="navbar-glass pointer-events-auto relative z-50 transform-gpu"
      >
        <Dock className="mx-auto flex h-full w-max items-center justify-center border-0 bg-transparent px-2 shadow-none">
        {DATA.navbar.map((item) => (
          <DockIcon key={item.href}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "size-12"
                  )}
                  aria-label={item.label}
                >
                  <item.icon className="size-4" />
                </Link>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={8}>
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>
        ))}
        <Separator orientation="vertical" className="h-full" />
        {Object.entries(DATA.contact.social)
          .filter(([_, social]) => social.navbar)
          .map(([name, social]) => (
            <DockIcon key={name}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={social.url}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "size-12"
                    )}
                    aria-label={name}
                  >
                    <social.icon className="size-4" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="top" sideOffset={8}>
                  <p>{name}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}
        <Separator orientation="vertical" className="h-full py-2" />
        <DockIcon>
          <Tooltip>
            <TooltipTrigger asChild>
              <ModeToggle aria-label="Theme" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={8}>
              <p>Theme</p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>
        </Dock>
      </GlassSurface>
    </div>
  );
}
