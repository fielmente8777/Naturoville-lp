import { Banner, Container, OfferSlider, Section } from "@/components";
import { pageData } from "@/utils/pageData";
import Form1 from "../../components/forms/Form1";
import {
  Accommodation,
  Facilities,
  SignatureTherapies,
  Testimonials,
  WellnessPrograms,
} from "./components";
import LuxurySuitesSection from "../resort/components/LuxurySuitesSection";
import { resortPageData } from "../resort/resortPageData";
import EscapeCard from "../resort/components/EscapeCard";
import SlidingTitle from "@/components/slider/SlidingTitle";

export default function Home() {
  return (
    <main>

      
      <Banner {...pageData.bannerData} />
      {/* <OfferSlider /> */}
      {/* <SlidingTitle items= {pageData.slidingTitle.items}/> */}
      <Section className="bg-bg2 lg:!py-8 !py-4">
        <Container>
          <div className="md:border md:border-primary max-md:[&_form>div]:border max-md:[&_form>div]:border-primary/40">
            <Form1 />
          </div>
        </Container>
      </Section>
      {/* <EscapeCard {...pageData.vacationData}/> */}
      {/* <HolisticHealing {...pageData.holisticHealing} />*/}
      <WellnessPrograms {...pageData?.wellnessPrograms} />
      <Facilities {...pageData?.facilities} />
      <SignatureTherapies {...pageData?.signatureTherapies} />
      {/* <Accommodation {...pageData.accommodation} /> */}
      {/* <Testimonials {...pageData.testimonials} /> */}
      
      <LuxurySuitesSection {...resortPageData?.luxurySuites} />
      <Testimonials {...pageData.testimonials} />

      <Section className="bg-bg2 lg:!py-8 !py-4">
        <Container>
          <div className="md:border md:border-primary max-md:[&_form>div]:border max-md:[&_form>div]:border-primary/40">
            <Form1 />
          </div>
        </Container>
      </Section>
    </main>
  );
}
