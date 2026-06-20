/**
 * Events Page
 */

export default function Events() {
  return (
    <div className="container-max py-8">
      <h1 className="heading-1 mb-2">School Events</h1>
      <p className="text-muted mb-8">Upcoming events and activities</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { name: 'Sports Day', date: '2024-01-20', time: '9:00 AM', location: 'School Ground' },
          { name: 'Science Fair', date: '2024-01-25', time: '10:00 AM', location: 'School Hall' },
          { name: 'Annual Concert', date: '2024-02-10', time: '6:00 PM', location: 'Auditorium' },
          { name: 'Parent-Teacher Meeting', date: '2024-02-15', time: '3:00 PM', location: 'School' },
        ].map((event, i) => (
          <div key={i} className="card-hover">
            <h3 className="heading-4">{event.name}</h3>
            <div className="mt-4 space-y-2 text-sm">
              <p className="text-muted">📅 {new Date(event.date).toLocaleDateString()}</p>
              <p className="text-muted">🕐 {event.time}</p>
              <p className="text-muted">📍 {event.location}</p>
            </div>
            <button className="btn-primary mt-4 w-full">Learn More</button>
          </div>
        ))}
      </div>
    </div>
  )
}
