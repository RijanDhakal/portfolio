import { ProjectsData } from "@/lib/projects";
import { useState } from "react";

const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src);

const getMedias = (project: (typeof ProjectsData)[number]) => [
  ...(project.videos ?? []),
  ...(project.images ?? []),
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(ProjectsData[0]);
  const [selectedMedia, setSelectedMedia] = useState<string>(
    getMedias(ProjectsData[0])[0] ?? ""
  );

  const medias = getMedias(selectedProject);

  const handleSelectProject = (project: typeof selectedProject) => {
    setSelectedProject(project);
    setSelectedMedia(getMedias(project)[0] ?? "");
  };

  return (
    <div className="mx-auto max-w-9xl flex h-[75vh] overflow-hidden bg-zinc-900 rounded-md">
      <div className="flex w-1/4 flex-col gap-4 overflow-y-auto bg-zinc-800 p-4">
        {ProjectsData.map((d) => {
          const active = d.title === selectedProject.title;
          return (
            <button
              key={d.title}
              type="button"
              onClick={() => handleSelectProject(d)}
              className={`h-fit w-full shrink-0 rounded-sm bg-[#0A0A0A] p-2 space-y-1.5 text-left ring-2 transition ${active ? "ring-[#1447E6]" : "ring-transparent hover:ring-zinc-600"
                }`}
            >
              <h1 className="font-archivo-black">{d.title}</h1>
              <img
                src={d.thumbnail}
                alt={`${d.title} thumbnail`}
                className="h-40 w-full object-cover"
              />
              <h2 className="font-urbanist text-sm text-zinc-400">
                {d.description.length > 125
                  ? `${d.description.slice(0, 125)} ...`
                  : d.description}
              </h2>
            </button>
          );
        })}
      </div>

      <div className="flex w-2/4 flex-col gap-4 p-4">
        <div className="flex h-[75%] w-full items-center justify-center overflow-hidden rounded-md bg-zinc-800">
          {selectedMedia &&
            (isVideo(selectedMedia) ? (
              <video
                key={selectedMedia}
                className="h-full w-full object-contain"
                controls
                disablePictureInPicture
                src={selectedMedia}
              />
            ) : (
              <img
                key={selectedMedia}
                className="h-full w-full object-contain"
                src={selectedMedia}
                alt={`${selectedProject.title} media`}
              />
            ))}
        </div>

        <div className="flex h-[25%] gap-4 overflow-x-auto overflow-y-hidden">
          {medias.map((src) => {
            const active = src === selectedMedia;
            return (
              <button
                key={src}
                type="button"
                onClick={() => setSelectedMedia(src)}
                className={`relative aspect-video h-full shrink-0 overflow-hidden rounded-md bg-zinc-800 ring-2 transition ${active ? "ring-[#0062FF]" : "ring-transparent opacity-70 hover:opacity-100"
                  }`}
              >
                {isVideo(src) ? (
                  <>
                    <video
                      src={src}
                      preload="metadata"
                      muted
                      className="pointer-events-none h-full w-full object-cover"
                      disablePictureInPicture
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-2xl text-white">
                      ▶
                    </span>
                  </>
                ) : (
                  <img
                    src={src}
                    alt={`${selectedProject.title} preview`}
                    className="h-full w-full object-cover"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex w-1/4 flex-col justify-between gap-4 overflow-y-auto bg-zinc-800 p-4">
        <h1 className="font-urbanist text-xl font-bold">
          {selectedProject.title.toUpperCase()}
        </h1>
        <div className="h-[70%] overflow-y-scroll" >
          <p className="font-urbanist text-sm">{selectedProject.description}</p>
        </div>
        {selectedProject.liveProjectUrl && (
          <a
            href={selectedProject.liveProjectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full space-y-1.5 rounded-md bg-[#0A0A0A] p-2 font-urbanist transition hover:bg-zinc-900"
          >
            <div>Access The Live URL :</div>
            <div className="break-all rounded-sm bg-zinc-800 p-1 text-sm">
              {selectedProject.liveProjectUrl}
            </div>
          </a>
        )}
      </div>
    </div>
  );
}