
function PageHeader({ eyebrow, title, description }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="eyebrow mb-4">{eyebrow}</p>

      <h1 className="page-title">
        {title}
      </h1>

      {description && (
        <p className="mt-5 text-lg leading-8 text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

export default PageHeader;
