"use client";

import Link from "next/link";
import { useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import { useTranslation } from "@/hooks/useTranslation";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import { ProjectCard } from "@/components/ProjectCard";
import { ImageSlider } from "@/components/ImageSlider";
import { X, ArrowRight, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/types/data";

const CATEGORY_CONFIG: Record<string, { label: string; icon: string; color: string }> = {
  "python-fastapi": {
    label: "Python FastAPI",
    icon: "🐍",
    color: "bg-blue-500 text-white",
  },
  "java-backend": {
    label: "Java Backend",
    icon: "☕",
    color: "bg-blue-500 text-white",
  },
  "php-laravel": {
    label: "PHP Laravel",
    icon: "🐘",
    color: "bg-red-500 text-white",
  },
  "nodejs-express": {
    label: "Node.js + Express",
    icon: "🟢",
    color: "bg-emerald-500 text-white",
  },
  "nextjs-fullstack": {
    label: "Next.js Fullstack",
    icon: "🟣",
    color: "bg-violet-500 text-white",
  },
};

export const ProjectsGridClient = () => {
  const { isDark } = useTheme();
  const { t } = useTranslation();
  const data = usePortfolioData();

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
    document.body.style.overflow = "unset";
  };

  // Group projects by category
  const groupedProjects = data.projects.reduce(
    (acc, project) => {
      const cat = project.category || "nextjs-fullstack";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(project);
      return acc;
    },
    {} as Record<string, typeof data.projects>,
  );

  const categoryOrder = ["python-fastapi", "java-backend", "php-laravel", "nodejs-express", "nextjs-fullstack"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <p
        className={`text-sm font-semibold uppercase tracking-widest mb-3 ${
          isDark ? "text-blue-400" : "text-blue-600"
        }`}
      >
        {t("projects.projectsHeading")}
      </p>
      <h1
        className={`text-3xl sm:text-4xl font-bold tracking-tight ${
          isDark ? "text-white" : "text-gray-900"
        }`}
      >
        {t("projects.projectsTitle")}
      </h1>
      <p
        className={`mt-4 text-lg max-w-2xl leading-relaxed ${
          isDark ? "text-gray-400" : "text-gray-600"
        }`}
      >
        {t("projects.description")}
      </p>

      {/* Category sections */}
      <div className="mt-10 space-y-16">
        {categoryOrder.map((catKey) => {
          const projects = groupedProjects[catKey];
          if (!projects || projects.length === 0) return null;
          const config = CATEGORY_CONFIG[catKey];

          return (
            <section key={catKey} className="mb-16">
              <div className="flex items-center gap-3 mb-8">
                <div
                  className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${config.color}`}
                >
                  <span>{config.icon}</span>
                  {config.label}
                </div>
                <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onViewProject={openModal}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-16 text-center">
        <Link
          href="/projects"
          className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
            isDark
              ? "text-blue-400 hover:text-blue-300"
              : "text-blue-600 hover:text-blue-700"
          }`}
        >
          {t("projects.seeAllProjects")}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Project Detail Modal */}
      {isModalOpen && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={closeModal}
          />

          {/* Modal Content */}
          <div
            className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl ${
              isDark ? "bg-gray-800" : "bg-white"
            }`}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className={`absolute top-4 right-4 z-50 p-2 rounded-full transition-colors ${
                isDark
                  ? "hover:bg-gray-700 text-gray-300"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Header Image */}
            <ImageSlider
              images={selectedProject.details}
              title={selectedProject.title}
            />

            {/* Modal Body */}
            <div className="p-6 md:p-8">
              {/* Description */}
              <div className="mb-6">
                <h4
                  className={`text-lg font-semibold mb-3 ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}
                >
                  About This Project
                </h4>
                <p
                  className={`leading-relaxed ${
                    isDark ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {selectedProject.description ||
                    "A detailed description of this project showcasing modern development practices and innovative solutions."}
                </p>
              </div>

              {/* Technologies */}
              {selectedProject.technologies && (
                <div className="mb-6">
                  <h4
                    className={`text-lg font-semibold mb-3 ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className={`px-3 py-1 rounded-full text-sm ${
                          isDark
                            ? "bg-gray-700 text-gray-300"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Features */}
              {selectedProject.features && (
                <div className="mb-6">
                  <h4
                    className={`text-lg font-semibold mb-3 ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    Key Features
                  </h4>
                  <ul
                    className={`space-y-2 ${
                      isDark ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    {selectedProject.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>View Live Demo</span>
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                      isDark
                        ? "bg-gray-700 hover:bg-gray-600 text-white"
                        : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                    }`}
                  >
                    <Github className="w-4 h-4" />
                    <span>View Source Code</span>
                  </a>
                )}
                {selectedProject.figmaUrl && (
                  <a
                    href={selectedProject.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Figma Design</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
