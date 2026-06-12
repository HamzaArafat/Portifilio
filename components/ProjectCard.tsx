import Image from 'next/image';
import Link from 'next/link';

// تحديد الـ interface ليتطابق مع مصفوفة الـ projects في ملف Hero
interface Project {
  id: number;
  title: string;
  description: string;
  image: string; // تم التعديل هنا ليطابق مصفوفتك
  tags: string[];
  href: string;  // تم التعديل هنا ليطابق مصفوفتك
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div style={{ background: "radial-gradient(ellipse at 50% 80%,rgba(59,127,245,0.2) 0%,transparent 60%)" }} className="max-w-full overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-zinc-900">
      
      {/* قسم الصورة - يأخذ العرض بالكامل */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-w-768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 hover:scale-105"
          priority={false}
        />
      </div>

      {/* محتوى الكارد (التفاصيل) */}
      <div className="p-5">
        {/* العنوان */}
        <h3 className="mb-2 text-xl font-bold tracking-tight text-gray-950 dark:text-white">
          {project.title}
        </h3>

        {/* الوصف */}
        <p className="mb-4 text-sm font-normal text-gray-600 line-clamp-2 dark:text-gray-400">
          {project.description}
        </p>

        {/* الـ Tags الإضافية الخاصة بمشروعك لمظهر أكثر احترافية */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-800 dark:bg-zinc-800 dark:text-zinc-300">
              {tag}
            </span>
          ))}
        </div>

        {/* زرار Learn More */}
        <Link
          href={project.href}
          className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-500 dark:hover:bg-blue-600"
        >
          Conatct Me
          <svg
            className="ms-2 h-3.5 w-3.5 rtl:rotate-180"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}