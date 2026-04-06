// app/projects/page.tsx

import React, { useState, useEffect } from 'react';
import Layout from '@/components/Layout'; // Adjust import path as needed
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { ChevronDown, ChevronUp } from 'lucide-react';


// Project Data – Full original descriptions

const projects = [
  {
    id: 1,
    title: "Community Participation in Local Governance for Rapid and Sustainable Development Initiative",
    content: (
      <>
        <p className="mb-5">
          The “Community Participation in Local Governance for Rapid and Sustainable Development” was a nationwide civic engagement and sensitisation initiative organized by the Governance, Justice and Peace Directorate (GJPD) in partnership with local dioceses, with support from Konrad Adenauer Stiftung (KAS).
        </p>
        <p className="mb-5">
          Officially launched in 2019, the overarching objective of the project was to encourage citizens to play an active role in local governance processes, deepen democratic participation at the district level and enhance grassroots development outcomes. The project sought to address the widespread apathy towards local governance participation in many communities by educating citizens about their roles, responsibilities and rights within Ghana’s decentralised governance system.
        </p>
        <p className="mb-5">
          Key activities included series of town hall meetings and public forums in various districts and regions in all twenty (20) dioceses across the country. Across these forums, community members engaged with local authority officials, civic educators such as the National Commission for Civic Education, traditional authorities and civil society actors in open dialogue on governance issues, budgeting, sanitation, development planning and revenue mobilisation.
        </p>
      </>
    ),
  },
  {
    id: 2,
    title: "Referendum on the Election of Metropolitan, Municipal and District Chief Executives (MMDCEs)",
    content: (
      <>
        <p className="mb-5">
          In 2019, the Directorate mounted a sensitisation programme ahead of a proposed constitutional referendum that would allow for the direct election of MMDCEs. This initiative included regional and diocesan sensitisation events that educated people on the issues around local governance reform, encouraged discussion and sought to increase public awareness and participation ahead of the referendum that was scheduled for December 2019.
        </p>
        <p className="mb-5">
          Activities were implemented across dioceses, utilising parish networks and volunteers to engage communities on why the referendum and subsequent local elections matter for democratic participation and local accountability. This work was done in partnership with bodies such as the National Commission for Civic Education (NCCE), the Electoral Commission, other church bodies and civil society partners.
        </p>
        <p className="mb-5">
          Even though the 2019 referendum effort did not proceed, the Church has continued to push the principle of electing MMDCEs as part of broader governance reform discussions.
        </p>
      </>
    ),
  },
  {
    id: 3,
    title: "Sahel Peace Initiative (SPI)",
    content: (
      <>
        <p className="mb-5">
          The Sahel Peace Initiative (SPI) is a regional, faith-based multi-stakeholder peacebuilding and social cohesion programme funded by Catholic Relief Services (CRS) and the Episcopal Conferences of the Sahelian countries of Mali, Niger and Burkina Faso as well as in the potentially at-risk coastal countries of Ghana and Cote d’Ivoire to address violent conflict, extremism and instability. The project was conceptualized in response to the growing insecurity, violent extremism, chieftaincy conflicts and cross-border threats spilling from the Sahel into northern Ghana and neighbouring countries.
        </p>
        <p className="mb-5">
          In Ghana, the programme is implemented by the Governance, Justice and Peace Directorate (GJPD). The Directorate works closely with Ministries (Ministries of Defence, National Security, Interior), government agencies (National Peace Council, Ghana National Counter-Terrorism Fusion Centre, NCCRM, etc.), development partners (KAS, CRS, UNDP, etc.), traditional authorities, faith leaders (Christian and Muslim), youth groups, women leaders, security agencies, civil society organisations and local government actors to address the underlying drivers of conflict such as exclusion, unemployment, political manipulation, land and chieftaincy disputes, misinformation and inter-communal mistrust.
        </p>
        <p className="mb-5">
          Since its formal launch in October 2022 in Ghana, the SPI has undertaken major multi-layered peace interventions and recorded very key milestones engaging:
        </p>
        <ul className="list-disc pl-6 mb-5 space-y-2 text-muted-foreground">
          <li>Local communities and traditional authorities in peace education and collaboration.</li>
          <li>Inter-religious actors across provinces for dialogue and tolerance.</li>
          <li>National structures for strategic partnerships with security, media, civil society and government.</li>
          <li>Cross-regional strategies that link Ghana’s internal stability to peace dynamics in the broader Sahel context.</li>
        </ul>
        <p className="mb-5">
          The SPI has strengthened local capacities for conflict prevention and early warning while supporting mediation and reconciliation processes, including the successful facilitation of peace between the Doba and Kandiga communities in the Upper East Region. At the national level, SPI has provided strategic leadership by convening a high-level peace and security forum in 2024 that brought together government institutions, security agencies, traditional leaders, media, civil society and faith leaders to develop a five-year peace framework and enhance interreligious dialogue, humanitarian coordination and counter-extremism advocacy. The initiative has also deepened collaboration between the Church and state security, with state security actors aligning community-based peacebuilding with national security priorities. In addressing root causes of instability, the SPI uses national dialogues and forums (such as “The Political Economy of Conflict: Exploring Youth Unemployment as a Catalyst for Building Stability”) to highlight underlying drivers of insecurity, especially youth unemployment and economic disenfranchisement as part of broader peace and stability strategies.
        </p>
      </>
    ),
  },
  {
    id: 4,
    title: "Election Observation",
    content: (
      <>
        <p className="mb-5">
          The Ghana Catholic Bishops’ Conference (GCBC) through the GJPD has, over the years, undertaken election observation and electoral education activities as part of the Church’s commitment to democratic governance, accountability and peaceful political participation in Ghana. The Church has been visibly present during the Fourth Republic beginning from 1992 rolling out civic and voter education programmes as well as election observations.
        </p>
        <p className="mb-5">
          Through structured observation missions, voter education initiatives and collaboration with other civil society and faith-based organisations, GJPD has deployed trained observers to monitor key phases of national elections, including pre-election preparations, polling day processes, vote counting and post-election environments.
        </p>
        <p className="mb-5">
          In 2016, the Church deployed more than two thousand (2,000) trained observers to all twenty (20) dioceses across the country. In 2020, the number of observers increased significantly to five thousand (5,000) across the country. However, in 2024, less than one thousand (1,000) observers were deployed as a result of insufficient funding. Through trained observer deployment, peace messaging and stakeholder engagement, GJPD has contributed to the integrity, transparency and peaceful conduct of elections in Ghana. These efforts have complemented the work of the Electoral Commission of Ghana and other institutions, while reinforcing the Church’s role as a neutral moral voice promoting participation and accountability.
        </p>
      </>
    ),
  },
  {
    id: 5,
    title: "Dealing with the Aftermath of Slave Trade and Slavery",
    content: (
      <>
        <p className="mb-5">
          In September 2024, As part of its justice and reconciliation mandate, the Governance, Justice and Peace Directorate (GJPD) collaborated with the Justice and Peace Commission of Germany to organise a week-long international workshop on “Dealing with the Aftermath of Slave Trade and Slavery.” Hosted at the Elmina Castle, a historic symbol of the trans-Atlantic slave trade, the workshop brought together faith leaders, traditional authorities, scholars, civil society actors, activists and justice advocates from Africa, Europe and the Americas.
        </p>
        <p className="mb-5">
          The programme combined critical reflection on the historical and contemporary impacts of slavery with dialogue on racism, inequality, historical trauma and pathways toward reconciliation and restorative justice. A key highlight was a pilgrimage to Fort Gross Friedrichsburg in Princes Town, providing participants with a space for remembrance, prayer and moral reflection on shared responsibility for healing historical wounds.
        </p>
        <p className="mb-5">
          The workshop strengthened transnational Church collaboration on justice and peace, reaffirmed the Catholic Church’s commitment to human dignity and laid the foundation for continued dialogue and joint action on addressing the enduring legacies of slavery in contemporary society.
        </p>
      </>
    ),
  },
];

// Sponsors Carousel

const SponsorsCarousel = () => {
  const [api, setApi] = useState<CarouselApi>();

  // Use BASE_URL to support deployments under a subpath (e.g., /site/)
  const base = import.meta.env.BASE_URL || "/";

  const sponsors = [
    { src: `${base}partners/logo1.jpeg`, name: "Partner 1" },
    { src: `${base}partners/logo2.jpeg`, name: "Partner 2" },
    { src: `${base}partners/logo3.jpeg`, name: "Partner 3" },
    { src: `${base}partners/logo4.jpeg`, name: "Partner 4" },
    { src: `${base}partners/logo5.jpeg`, name: "Partner 5" },
  ];

  useEffect(() => {
    if (!api) return;

    const isDesktop = window.innerWidth >= 1024;
    if (!isDesktop) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 3200);

    return () => clearInterval(interval);
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ align: "center", loop: true }}
      className="w-full max-w-6xl mx-auto px-4"
    >
      <CarouselContent className="-ml-2 md:-ml-4">
        {sponsors.map((sponsor, idx) => (
          <CarouselItem
            key={idx}
            className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 pl-2 md:pl-4"
          >
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 h-28 md:h-32 flex items-center justify-center p-5 md:p-6 border border-gray-200/40">
              <img
                src={sponsor.src}
                alt={`${sponsor.name} logo`}
                className="max-h-20 md:max-h-24 w-auto object-contain transition-all duration-300"
                loading="lazy"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};


// Main Page

export default function ProjectsPage() {
  const [openProject, setOpenProject] = useState<number | null>(null);

  const toggleProject = (id: number) => {
    setOpenProject(openProject === id ? null : id);
  };

  return (
    <Layout>
        {/* Header */}
        <section className="bg-primary py-16 md:py-24">
          <div className="container text-center">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
              Projects & Programmes
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Advancing good governance, peacebuilding, civic education, justice, reconciliation and community development across Ghana.
            </p>
          </div>
        </section>

        {/* Projects Accordion */}
        <section className="py-8 md:py-12">
          <div className="container max-w-4xl mx-auto px-4 md:px-6">
            <h2 className="section-title font-heading text-3xl font-bold text-foreground mb-6 text-center">Our Key Initiatives</h2>
            <div className="space-y-5">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-200/70 overflow-hidden hover:shadow-md transition-all duration-200"
                >
                  <button
                    type="button"
                    onClick={() => toggleProject(project.id)}
                    className="w-full px-6 md:px-8 py-6 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2 transition-colors"
                    aria-expanded={openProject === project.id}
                    aria-controls={`project-panel-${project.id}`}
                  >
                    <h2 className="text-xl md:text-2xl font-semibold text-foreground pr-10">
                      {project.title}
                    </h2>
                    {openProject === project.id ? (
                      <ChevronUp className="h-7 w-7 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-7 w-7 text-gray-500 flex-shrink-0" />
                    )}
                  </button>

                  <div
                    id={`project-panel-${project.id}`}
                    className={`transition-all duration-400 ease-in-out overflow-hidden ${
                      openProject === project.id ? 'max-h-[5000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 md:px-8 pb-10 pt-2">
                      <div className="prose prose-lg max-w-none text-muted-foreground">
                        {project.content}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="bg-secondary py-10 md:py-20">
          <div className="container text-center max-w-6xl mx-auto px-4 md:px-6">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-6 tracking-tight">
              Our Partners
                </h2>
            <SponsorsCarousel />
          </div>
        </section>
    </Layout>
  );
}