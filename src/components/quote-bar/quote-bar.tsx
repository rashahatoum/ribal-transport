import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { ButtonLink } from "@/components/ui/button-link";
import { businessPhone } from "@/config/contact";
import { quoteHref } from "@/config/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { QuoteBarShell } from "./quote-bar-shell";

/**
 * Phone-only bar fixed to the bottom of the home page: the quote button and a
 * direct WhatsApp link, for the stretches of the page where neither the navbar
 * (no button below `sm`) nor the content offers them. From `sm` up the navbar
 * button does this job, so the bar is not rendered there.
 */
export async function QuoteBar() {
  const dict = await getDictionary();

  return (
    <QuoteBarShell label={dict.quoteBar.label}>
      <div className="flex gap-3">
        <ButtonLink href={quoteHref} arrow className="h-12 flex-1">
          {dict.header.cta}
        </ButtonLink>
        <a
          href={`https://wa.me/${businessPhone.number}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={dict.footer.cta.whatsapp}
          className="btn btn-outline size-12 shrink-0"
        >
          <WhatsappLogoIcon aria-hidden="true" weight="bold" className="size-5" />
        </a>
      </div>
    </QuoteBarShell>
  );
}
