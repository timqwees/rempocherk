import { createFileRoute, notFound } from "@tanstack/react-router";
import SiteShell from "@/components/service/SiteShell";
import ServiceHero from "@/components/service/ServiceHero";
import ProjectStory from "@/components/projects/ProjectStory";
import ProjectGallery from "@/components/projects/ProjectGallery";
import NextProject from "@/components/projects/NextProject";
import ConsultationForm from "@/components/site/ConsultationForm";
import { getProject } from "@/components/projects/projectDetails";
import { breadcrumbSchema, pageHead } from "@/components/service/pageHead";
import { SITE_URL } from "@/components/site/seoSchema";

const crumbsFor = (p) => [
  { label: "Главная", to: "/" },
  { label: "Проекты", to: "/proekty" },
  { label: p.title, to: `/proekty/${p.slug}` },
];

export const Route = createFileRoute("/proekty/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData: p }) =>
    p
      ? pageHead({
          title: `${p.title}, ${p.area} — проект студии Почерк ремонта`,
          description: `${p.title}: ${p.meta}. ${p.services.join(", ")}. Срок ${p.duration}. Задача, решение и фото реализованного интерьера в Москве.`,
          path: `/proekty/${p.slug}`,
          image: p.image,
          imageAlt: p.alt || p.title,
          schemas: [
            {
              "@context": "https://schema.org",
              "@type": "CreativeWork",
              name: p.title,
              description: p.solution,
              image: [p.image, ...p.gallery],
              dateCreated: p.year,
              locationCreated: { "@type": "Place", name: `${p.location}, Москва` },
              creator: { "@id": `${SITE_URL}/#studio` },
            },
            breadcrumbSchema(crumbsFor(p)),
          ],
        })
      : {},
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();
  const crumbs = crumbsFor(project);

  return (
    <SiteShell>
      <ServiceHero
        crumbs={[crumbs[0], crumbs[1], { label: project.title }]}
        title={project.title}
        lead={project.meta}
        image={project.image}
        alt={project.alt}
        chips={[project.area, project.year, project.duration]}
      />
      <ProjectStory project={project} />
      <ProjectGallery project={project} />
      <NextProject project={project.next} />
      <ConsultationForm />
    </SiteShell>
  );
}
