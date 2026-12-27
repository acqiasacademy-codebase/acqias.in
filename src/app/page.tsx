import { About } from "@/components/sections/About";
import { Courses } from "@/components/sections/Courses";
import { Cta } from "@/components/sections/Cta";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Faculty } from "@/components/sections/Faculty";
import { Students } from "@/components/sections/Students";
import { Stories } from "@/components/sections/Stories";
import { WhyUs } from "@/components/sections/WhyUs";
import { site } from "@/lib/site";
import { getCourses, getFaculty, getStudents, getTestimonials } from "@/services";
import { faqs } from "@/components/sections/faq-data";

export default async function Home() {
  const [courses, students, faculty, testimonials] = await Promise.all([
    getCourses(),
    getStudents(),
    getFaculty(),
    getTestimonials(),
  ]);
  const organization = {
    "@type": "EducationalOrganization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    description: site.description,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Quantum Leap, Plot No. 96/3603, Jayadev Vihar",
      addressLocality: site.city,
      addressRegion: "Odisha",
      postalCode: "751013",
      addressCountry: "IN",
    },
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      ...courses.map((course) => ({
        "@type": "Course",
        name: course.title,
        description: course.summary,
        provider: { "@id": organization["@id"] },
      })),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <Students students={students} />
        <About />
        <Courses courses={courses} />
        <WhyUs />
        <Faculty faculty={faculty} />
        <Stories items={testimonials} />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
