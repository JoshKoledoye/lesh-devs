import PythonTrack from '../components/python'
import JavaTrack from '../components/java'

export default function LessonsPage({
  activeLanguage,
  onSelectLanguage,
  onBackHome,
  onOpenEditor,
  onCompleteLevel,
  completedPythonLevels = [],
  completedJavaLevels = [],
}) {
  return (
    <main className="lessons-page">
      <div className="container">
        <div className="lessons-page-bar">
          <button type="button" className="btn btn-outline" onClick={onBackHome}>
            ← Back to Landing Page
          </button>

          <div className="holomat-lang-tabs" role="tablist" aria-label="Select Language Track">
            {['Python', 'Java', 'HTML', 'CSS', 'JavaScript', 'C'].map((lang) => (
              <button
                type="button"
                key={lang}
                role="tab"
                aria-selected={activeLanguage === lang}
                className={`holo-tab ${activeLanguage === lang ? 'active' : ''}`}
                onClick={() => onSelectLanguage(lang)}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeLanguage === 'Python' ? (
        <PythonTrack
          onOpenEditor={onOpenEditor}
          onCompleteLevel={onCompleteLevel}
          completedLevels={completedPythonLevels}
        />
      ) : activeLanguage === 'Java' ? (
        <JavaTrack
          onOpenEditor={onOpenEditor}
          onCompleteLevel={onCompleteLevel}
          completedLevels={completedJavaLevels}
        />
      ) : (
        <section className="section">
          <div className="container">
            <div className="challenge-box">
              <span className="challenge-badge">{activeLanguage.toUpperCase()} · COMING NEXT</span>
              <h2>{activeLanguage} Lessons Are Being Built</h2>
              <p>
                Python ({completedPythonLevels.length}/13 levels completed) and Java (
                {completedJavaLevels.length} levels completed) are currently active pilot tracks.
                Switch back to Python or Java to jump into your lessons now.
              </p>
              <div className="pane-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onSelectLanguage('Python')}
                >
                  Go to Python Lessons →
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => onSelectLanguage('Java')}
                >
                  Go to Java Lessons →
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
