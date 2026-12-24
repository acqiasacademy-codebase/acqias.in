import { About } from "@/components/sections/About";
import { Achievers } from "@/components/sections/Achievers";
import { Courses } from "@/components/sections/Courses";
import { Cta } from "@/components/sections/Cta";
import { Faculty } from "@/components/sections/Faculty";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Stories } from "@/components/sections/Stories";
import { WhyUs } from "@/components/sections/WhyUs";
import { site } from "@/lib/site";
import { getAchievers, getCourses, getFaculty, getTestimonials } from "@/services";

export default async function Home() {
  const [courses, achievers, faculty, stories] = await Promise.all([getCourses(), getAchievers(), getFaculty(), getTestimonials()]);
  const org = { "@type": "EducationalOrganization", "@id": `${site.url}/#org`, name: site.name, url: site.url, description: site.description,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: "Odisha", addressCountry: "IN" } };
  const jsonLd = { "@context": "https://schema.org", "@graph": [org, ...courses.map((c) => ({
    "@type": "Course", name: c.title, description: c.summary, provider: { "@id": org["@id"] },
     }))] };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main id="main">
        <Hero />
        <Achievers rows={achievers} />
        <About />
        <Courses courses={courses} />
        <WhyUs />
        <Faculty faculty={faculty} />
        <Stories items={stories} />
        <Faq />
        <Cta options={courses.map((c) => c.title)} />
      </main>
      <Footer />
    </>
  );
}
