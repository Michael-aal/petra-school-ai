/**
 * Assignments Page
 */

export default function Assignments() {
  return (
    <div className="container-max py-8">
      <h1 className="heading-1 mb-2">Assignments</h1>
      <p className="text-muted mb-8">Manage and track your assignments</p>

      <div className="space-y-4">
        {[
          { subject: 'Mathematics', title: 'Chapter 5 Exercises', dueDate: '2024-01-15', status: 'pending' },
          { subject: 'English', title: 'Essay: Climate Change', dueDate: '2024-01-12', status: 'submitted' },
          { subject: 'Physics', title: 'Lab Report', dueDate: '2024-01-18', status: 'pending' },
        ].map((assignment, i) => (
          <div key={i} className="card-base">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="heading-4">{assignment.title}</h3>
                <p className="text-muted text-sm">{assignment.subject}</p>
                <p className="text-muted text-sm">Due: {new Date(assignment.dueDate).toLocaleDateString()}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                assignment.status === 'submitted' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
              }`}>
                {assignment.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
