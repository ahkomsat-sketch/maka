export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Maka</h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>
          Built with AI Studio - The fastest path from prompt to production with Gemini.
        </p>
        <a 
          href="https://aistudio.google.com/apps" 
          style={{ 
            display: 'inline-block', 
            marginTop: '2rem', 
            padding: '0.75rem 1.5rem', 
            background: '#0070f3', 
            color: 'white', 
            textDecoration: 'none', 
            borderRadius: '5px',
            fontWeight: 'bold'
          }}
        >
          Start building
        </a>
      </div>
    </main>
  )
}
