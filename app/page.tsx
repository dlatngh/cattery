import Image from "next/image";

import { AnnouncementBadge } from "@/components/elements/announcement-badge";
import { ButtonLink, PlainButtonLink } from "@/components/elements/button";
import { Link } from "@/components/elements/link";
import { Logo, LogoGrid } from "@/components/elements/logo-grid";
import { Screenshot } from "@/components/elements/screenshot";
import { ArrowNarrowRightIcon } from "@/components/icons/arrow-narrow-right-icon";
import { CallToActionSimple } from "@/components/sections/call-to-action-simple";
import {
  FAQsTwoColumnAccordion,
  Faq,
} from "@/components/sections/faqs-two-column-accordion";
import {
  Feature,
  FeaturesTwoColumnWithDemos,
} from "@/components/sections/features-two-column-with-demos";
import { Text } from "@/components/elements/text";
import { HeroLeftAlignedWithPhoto } from "@/components/sections/hero-left-aligned-with-photo";
export default function Page() {
  return (
    <>
      {/* Hero */}
      <HeroLeftAlignedWithPhoto
        id="hero"
        // eyebrow={<AnnouncementBadge href="#" text="Oatmeal raises 80M Series A funding" cta="Learn more" />}
        headline="Welcome to Our Premier Maine Coon Cattery in Renton, Washington "
        subheadline={
          <p>
            If you're searching for Maine Coon kittens for sale in Seattle, WA,
            you've come to the right place! We are a dedicated Maine Coon
            breeder in Washington State, specializing in breeding large,
            beautiful, and healthy Maine Coon cats and Maine Coon kittens.
            Located in Renton, we proudly serve families across King, Pierce,
            Kitsap, Thurston, and Snohomish counties—including cities like
            Seattle, Bellevue, Issaquah, Tacoma, Bellingham, Kent, Gig Harbor,
            and Puyallup.
          </p>
        }
        cta={
          <div className="flex items-center gap-4">
            <ButtonLink href="#" size="lg">
              View our cats!
            </ButtonLink>

            <PlainButtonLink href="#" size="lg">
              Learn more about us!
              <ArrowNarrowRightIcon />
            </PlainButtonLink>
          </div>
        }
        photo={
          <Image
            className="bg-black/75 not-dark:hidden rounded-md"
            src="https://images2.alphacoders.com/114/1141168.jpg"
            alt=""
            width={3440}
            height={1990}
          />
        }
        footer={
          <>
            <LogoGrid>
              <Logo>
                <Image
                  src="/img/logos/White-Globe-Name-Cat-No-Website.png"
                  className="not-dark:hidden object-contain"
                  alt=""
                  width={600}
                  height={32}
                />
              </Logo>
              <Logo>
                <Image
                  src="/img/logos/CFA-Standard-Logo-150-300x113.png"
                  className="not-dark:hidden object-contain"
                  alt=""
                  width={600}
                  height={200}
                />
              </Logo>
            </LogoGrid>
            <Text size="md">
              We are a Registered TICA & CFA Breeder
            </Text>
          </>
        }
      />
      {/* Features */}
      <FeaturesTwoColumnWithDemos
        id="features"
        eyebrow="Powerful features"
        headline="Our Maine Coon breeding program features champion bloodlines imported directly from Europe."
        subheadline={
          <p>
            Ensuring that every Maine Coon kitten for sale meets the highest
            standards of health, temperament, and beauty. Whether you’re looking
            for a show-quality Maine Coon or a lovable family companion, our
            Maine Coon cats for sale are raised in a loving, clean, and
            cage-free environment.
          </p>
        }
        features={
          <>
            <Feature
              demo={
                <Screenshot wallpaper="purple" placement="bottom-right">
                  <Image
                    src="/img/cats/red_maine_coon_adult_2.webp"
                    alt=""
                    className="bg-white/75 sm:hidden dark:hidden"
                    width={1000}
                    height={800}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_2.webp"
                    alt=""
                    className="bg-black/75 not-dark:hidden sm:hidden"
                    width={1000}
                    height={800}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_2.webp"
                    alt=""
                    className="bg-white/75 max-sm:hidden lg:hidden dark:hidden"
                    width={1800}
                    height={660}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_2.webp"
                    alt=""
                    className="bg-black/75 not-dark:hidden max-sm:hidden lg:hidden"
                    width={1800}
                    height={660}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_2.webp"
                    alt=""
                    className="bg-white/75 max-lg:hidden xl:hidden dark:hidden"
                    width={1300}
                    height={1300}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_2.webp"
                    alt=""
                    className="bg-black/75 not-dark:hidden max-lg:hidden xl:hidden"
                    width={1300}
                    height={1300}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_2.webp"
                    alt=""
                    className="bg-white/75 max-xl:hidden dark:hidden"
                    width={1800}
                    height={1250}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_2.webp"
                    alt=""
                    className="bg-black/75 not-dark:hidden max-xl:hidden"
                    width={1800}
                    height={1250}
                  />
                </Screenshot>
              }
              headline="Kittens"
              subheadline={
                <p>
                  All Kittens ready to go home are spayed/neutered with their
                  first shots and microchipped. Kittens also have pedigree and
                  are registered with CFA.
                </p>
              }
              cta={
                <Link href="#">
                  See available kittens <ArrowNarrowRightIcon />
                </Link>
              }
            />
            <Feature
              demo={
                <Screenshot wallpaper="brown" placement="bottom-left">
                  <Image
                    src="/img/cats/red_maine_coon_adult_1.webp"
                    alt=""
                    className="bg-white/75 sm:hidden dark:hidden"
                    width={1000}
                    height={800}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_1.webp"
                    alt=""
                    className="bg-black/75 not-dark:hidden sm:hidden"
                    width={1000}
                    height={800}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_1.webp"
                    alt=""
                    className="bg-white/75 max-sm:hidden lg:hidden dark:hidden"
                    width={1800}
                    height={660}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_1.webp"
                    alt=""
                    className="bg-black/75 not-dark:hidden max-sm:hidden lg:hidden"
                    width={1800}
                    height={660}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_1.webp"
                    alt=""
                    className="bg-white/75 max-lg:hidden xl:hidden dark:hidden"
                    width={1300}
                    height={1300}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_1.webp"
                    alt=""
                    className="bg-black/75 not-dark:hidden max-lg:hidden xl:hidden"
                    width={1300}
                    height={1300}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_1.webp"
                    alt=""
                    className="bg-white/75 max-xl:hidden dark:hidden"
                    width={1800}
                    height={1250}
                  />
                  <Image
                    src="/img/cats/red_maine_coon_adult_1.webp"
                    alt=""
                    className="bg-black/75 not-dark:hidden max-xl:hidden"
                    width={1800}
                    height={1250}
                  />
                </Screenshot>
              }
              headline="Available Cats"
              subheadline={
                <p>
                  At times, we have retired Queens and Kings available for
                  adoption. We prioritize the well-being of our cats and believe
                  their lives should extend beyond breeding. When ready to
                  transition into loving homes, we offer them at a discounted
                  rate. Rest assured, these cats have the best temperaments,
                  thanks to our dedicated care and their social experiences with
                  other cats and people.
                </p>
              }
              cta={
                <Link href="#">
                  See our Retired Kings & Queens <ArrowNarrowRightIcon />
                </Link>
              }
            />
          </>
        }
      />
      {/* FAQs */}
      <FAQsTwoColumnAccordion id="faqs" headline="Questions & Answers">
        <Faq
          id="faq-1"
          question="Sample question 1"
          answer="Yes, but don't worry, you won't be charged until the trial period is over. We won't send you an email reminding you when this happens because we are really hoping you'll forget and we can keep charging you until your cards expires"
        />
        <Faq
          id="faq-2"
          question="Sample question 2"
          answer="Yes, the more the merrier! Oatmeal works best when your entire company has access. We will charge you per additional seat, but we won't tell you about this until you get your invoice."
        />
        <Faq
          id="faq-3"
          question="Sample question 3"
          answer="Not just India! We have people in lots of countries around the world pretending to be an AI, including some that are currently under sanctions, so we can't legally mention them here."
        />
        <Faq
          id="faq-4"
          question="Sample question 4"
          answer="Absolutely. The idea is that we transition you away from email entirely, so you become completely dependent on our service. Like a parasite living off a host."
        />
      </FAQsTwoColumnAccordion>
      {/* Call To Action */}
      <CallToActionSimple
        id="call-to-action"
        headline="Looking to bring home a stunning, healthy Maine Coon kitten or cat? "
        subheadline={
          <p>
            To inquire about available Maine Coon kittens or to join our
            exclusive waitlist for upcoming litters, simply fill out the contact
            form below. Early reservations are highly recommended—our kittens go
            quickly!
          </p>
        }
        cta={
          <div className="flex items-center gap-4">
            <ButtonLink href="#" size="lg">
              Contact us!
            </ButtonLink>
          </div>
        }
      />
    </>
  );
}
