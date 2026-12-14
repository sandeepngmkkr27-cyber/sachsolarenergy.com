import { useState } from 'react';
import { Camera, ImagePlus, MapPin, X, Zap } from 'lucide-react';
import type { ProjectItem } from '../types';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onOpenUploadProject: () => void;
}

type SegmentFilter = 'All' | 'Residential' | 'Commercial' | 'Industrial';

export function ProjectsSection({ projects, onOpenUploadProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<SegmentFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'All' ? projects : projects.filter((p) => p.segment === filter);

  return (
    <section id="projects" className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#14532D]">Our Projects</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
              Real Solar Installation Showcase
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Every project displayed here is an authentic installation photograph uploaded by our team along with verified plant capacity, site location, and system details.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenUploadProject}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#103A7E] text-white text-sm font-semibold hover:bg-[#0B2859] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ImagePlus className="w-4 h-4" />
              <span>Upload Real Project</span>
            </button>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-10 sm:p-14 text-center">
            <div className="mx-auto w-14 h-14 rounded-xl bg-[#103A7E]/10 text-[#103A7E] flex items-center justify-center">
              <Camera className="w-7 h-7" />
            </div>
            <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-slate-900">
              Project Gallery Ready for Real Site Photographs
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
              We strictly display real SACH SOLAR ENERGY installations rather than stock or fabricated case studies. Team members can upload site photographs with kW capacity, location, and installation notes directly through the Admin Console.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={onOpenUploadProject}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#14532D] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ImagePlus className="w-4 h-4" />
                <span>Add First Installation Photo</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-8 flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
              {(['All', 'Residential', 'Commercial', 'Industrial'] as SegmentFilter[]).map(
                (seg) => (
                  <button
                    key={seg}
                    type="button"
                    onClick={() => setFilter(seg)}
                    className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      filter === seg
                        ? 'bg-white text-[#103A7E] shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {seg}
                  </button>
                )
              )}
            </div>

            {visibleProjects.length === 0 ? (
              <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-600">
                No {filter.toLowerCase()} installations uploaded yet.
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {visibleProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group rounded-xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-[#103A7E]/45 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="block relative aspect-[4/3] w-full overflow-hidden bg-slate-100 cursor-pointer text-left"
                    >
                      <img
                        src={project.imageUrl}
                        alt={`${project.title} – ${project.capacity} solar installation in ${project.location}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </button>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#14532D] tabular-nums">
                          <span>{project.segment}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#103A7E]">
                            <Zap className="w-3.5 h-3.5" />
                            {project.capacity}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                          {project.title}
                        </h3>

                        <p className="mt-1.5 text-xs font-medium text-slate-500 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                          <span>{project.location}</span>
                        </p>

                        {project.description && (
                          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                            {project.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Lightbox Modal for full-size installation inspection */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-slate-900 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] bg-slate-900">
              <img
                src={selectedProject.imageUrl}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#14532D] tabular-nums">
                {selectedProject.segment} · {selectedProject.capacity} · {selectedProject.location}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
                {selectedProject.title}
              </h3>
              {selectedProject.description && (
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {selectedProject.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
