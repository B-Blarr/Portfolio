import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  inject,
  QueryList,
  ViewChildren,
} from '@angular/core';
import {
  ProjectOverlay,
  ProjectData,
} from '../../shared/components/project-overlay/project-overlay';
import { TranslatePipe } from '@ngx-translate/core';

const CARDELIA_IMAGE = '/videos/cardelia-cover.jpg';

@Component({
  selector: 'app-projects',
  imports: [ProjectOverlay, TranslatePipe],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  projectsList: ProjectData[] = [
    {
      title: '01',
      subtitle: 'Join',
      descriptionKey: 'projects.join.description',
      imageUrl: '/images/join.jpg',
      techs: [
        { name: 'Angular', iconUrl: '/icons/angular.svg' },
        { name: 'TypeScript', iconUrl: '/icons/typescript.svg' },
        { name: 'HTML', iconUrl: '/icons/html.svg' },
        { name: 'SCSS', iconUrl: '/icons/sass.svg' },
        { name: 'Supabase', iconUrl: '/icons/supabase.svg' },
      ],
      links: [
        { url: 'https://github.com/B-Blarr/join', labelKey: 'projects.githubButton' },
        { url: 'https://benjaminblarr.de/join', labelKey: 'projects.liveButton' },
      ],
    },

    {
      title: '02',
      subtitle: 'Voice Agent Nina',
      descriptionKey: 'projects.nina.description',
      imageUrl: '/images/voice-agent-nina.jpg',
      techs: [
        { name: 'ElevenLabs', iconUrl: '/icons/elevenlabs.svg' },
        { name: 'n8n', iconUrl: '/icons/n8n.svg' },
        { name: 'Django', iconUrl: '/icons/django.svg' },
        { name: 'PostgreSQL', iconUrl: '/icons/postgresql.svg' },
        { name: 'React', iconUrl: '/icons/react.svg' },
      ],
      links: [
        { url: 'https://github.com/B-Blarr/Voice-Agent-Hotel', labelKey: 'projects.githubButton' },
        { url: 'https://elmblick.benjaminblarr.de', labelKey: 'projects.hotelButton' },
      ],
    },

    {
      title: '03',
      subtitle: 'Cardelia',
      descriptionKey: 'projects.cardelia.description',
      imageUrl: CARDELIA_IMAGE,
      techs: [
        { name: 'Python', iconUrl: '/icons/python.svg' },
        { name: 'Django', iconUrl: '/icons/django.svg' },
        { name: 'PostgreSQL', iconUrl: '/icons/postgresql.svg' },
        { name: 'Supabase', iconUrl: '/icons/supabase.svg' },
      ],
      // Kein oeffentliches Repository. Der erste Knopf zeigt auf die
      // Architekturseite, der zweite startet die Demo ohne Konto.
      links: [
        { url: 'https://benjaminblarr.de/cardelia/', labelKey: 'projects.architectureButton' },
        { url: 'https://cardelia.de/demo?von=portfolio', labelKey: 'projects.liveButton' },
      ],
      video: {
        language: 'de',
        src: '/videos/cardelia.mp4',
        srcSmall: '/videos/cardelia-720p.mp4',
        poster: CARDELIA_IMAGE,
        subtitles: [
          { src: '/videos/cardelia.de.vtt', lang: 'de', label: 'Deutsch' },
          { src: '/videos/cardelia.en.vtt', lang: 'en', label: 'English' },
        ],
      },
    },

    {
      title: '04',
      subtitle: 'Coderr',
      descriptionKey: 'projects.coderr.description',
      imageUrl: '/images/coderr.jpg',
      techs: [
        { name: 'Python', iconUrl: '/icons/python.svg' },
        { name: 'Django', iconUrl: '/icons/django.svg' },
        { name: 'REST-API', iconUrl: '/icons/rest-api.svg' },
        { name: 'Linux', iconUrl: '/icons/linux.svg' },
      ],
      links: [
        { url: 'https://github.com/B-Blarr/Coderr-Backend', labelKey: 'projects.githubButton' },
        { url: 'https://coderr.benjaminblarr.de', labelKey: 'projects.liveButton' },
      ],
    },
  ];

  @ViewChildren('teaser') private teasers?: QueryList<ElementRef<HTMLButtonElement>>;

  private readonly changeDetector = inject(ChangeDetectorRef);

  selectedProject: ProjectData | null = null;
  isOverlayOpen = false;
  hoveredProjectSubtitle: string | null = null;

  openOverlay(project: ProjectData): void {
    this.selectedProject = project;
    this.isOverlayOpen = true;
  }

  /**
   * Closes the overlay and puts the focus back on the list entry of the
   * project that was shown last, so keyboard users continue where they are.
   */
  closeOverlay(): void {
    this.isOverlayOpen = false;
    this.changeDetector.detectChanges();
    const index = this.selectedProject ? this.projectsList.indexOf(this.selectedProject) : -1;
    this.teasers?.get(index)?.nativeElement.focus({ preventScroll: true });
  }

  nextProject(): void {
    const currentIndex = this.projectsList.indexOf(this.selectedProject!);
    const nextIndex = (currentIndex + 1) % this.projectsList.length;
    this.selectedProject = this.projectsList[nextIndex];
  }

  setHover(subtitle: string): void {
    this.hoveredProjectSubtitle = subtitle;
  }

  clearHover(): void {
    this.hoveredProjectSubtitle = null;
  }
}
