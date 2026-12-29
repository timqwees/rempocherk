import ImageReveal from "@/components/site/ImageReveal";

export default function ProjectGallery({ project }) {
  return (
    <section aria-label="Фотографии проекта" className="pb-16 lg:pb-24">
      <div className="mx-auto grid w-full max-w-[1360px] gap-3 px-5 sm:px-8 md:grid-cols-2 lg:px-12">
        {project.gallery.map((src, index) => (
          <ImageReveal
            key={src + index}
            src={src}
            alt={`${project.title} — фото интерьера ${index + 1}`}
            className="aspect-[4/3]"
          />
        ))}
      </div>
    </section>
  );
}