/**
 * Announcements Page
 */

export default function Announcements() {
  return (
    <div className="container-max py-8">
      <h1 className="heading-1 mb-2">Announcements</h1>
      <p className="text-muted mb-8">Stay updated with the latest school news</p>

      <div className="space-y-4">
        {[
          { title: 'Sports Day 2024', date: '2024-01-20', category: 'Event' },
          { title: 'Mid-term Exam Schedule', date: '2024-01-10', category: 'Academic' },
          { title: 'Library Extension Hours', date: '2024-01-08', category: 'Notice' },
        ].map((announcement, i) => (
          <div key={i} className="card-hover">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="heading-4">{announcement.title}</h3>
                <p className="text-muted text-sm">{new Date(announcement.date).toLocaleDateString()}</p>
              </div>
              <span className="badge badge-primary">{announcement.category}</span>
            </div>
            <p className="text-muted mt-3">Click to read full announcement...</p>
          </div>
        ))}
      </div>
    </div>
  )
}
