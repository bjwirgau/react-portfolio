import './PageLayout.css'

function PageLayout({ sidebar, content }) {
  return (
    <div className="page-shell">
      {sidebar}
      {content}
    </div>
  )
}

export default PageLayout
