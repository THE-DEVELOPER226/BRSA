import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { format, parseISO } from 'date-fns';
import { Calendar, MapPin, Clock } from 'lucide-react';

export default function UpcomingEvents() {
  const { data: events = [], isLoading } = useQuery({
    queryKey: ['events'],
    queryFn: () => base44.entities.Event.list('date'),
    initialData: []
  });

  const upcoming = events.
  filter((e) => e.date && new Date(e.date) >= new Date(new Date().toDateString())).
  slice(0, 6);

  return (
    <section id="events" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="section-label mb-3">Events</p>
            <h2 className="font-display text-bark text-4xl md:text-6xl leading-tight">Upcoming Events</h2>
          </div>
          <p className="text-foreground/70 max-w-xs text-sm leading-relaxed">Planting days, community events, and fundraisers. Open to all students and community members.

          </p>
        </div>

        {isLoading ?
        <div className="text-muted-foreground font-mono-tech text-xs uppercase tracking-[0.2em]">Loading…</div> :
        upcoming.length === 0 ?
        <div className="border border-dashed border-border p-12 text-center rounded-sm bg-white">
            <Calendar className="w-6 h-6 text-forest mx-auto mb-4" />
            <div className="font-display text-xl text-bark">No Events Scheduled</div>
            <p className="text-muted-foreground text-sm mt-2">
              Follow us on Instagram <span className="text-forest">@brsa.official</span> for upcoming planting days.
            </p>
          </div> :

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {upcoming.map((event) =>
          <article key={event.id} className="bg-white border border-border rounded-sm p-6 md:p-7 hover:border-forest transition-colors group">
                <div className="flex items-start gap-5">
                  <div className="text-center shrink-0 bg-secondary rounded-sm px-3 py-2 min-w-[56px]">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.15em] text-forest">
                      {format(parseISO(event.date), 'MMM')}
                    </div>
                    <div className="font-display text-3xl text-bark leading-none">
                      {format(parseISO(event.date), 'dd')}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-bark text-xl leading-tight group-hover:text-forest transition-colors">
                      {event.title}
                    </h3>
                    <div className="mt-2 space-y-1 text-sm text-foreground/60">
                      {event.time &&
                  <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> {event.time}</div>
                  }
                      {event.location &&
                  <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> {event.location}</div>
                  }
                    </div>
                    {event.description &&
                <p className="mt-3 text-sm text-foreground/70 line-clamp-2">{event.description}</p>
                }
                  </div>
                </div>
              </article>
          )}
          </div>
        }
      </div>
    </section>);

}