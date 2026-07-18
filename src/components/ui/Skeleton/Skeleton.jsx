import './Skeleton.css';

// Generic shimmer skeleton — accepts a className for shape control
export function Skeleton({ className = '', style }) {
  return <div className={`skeleton ${className}`} style={style} aria-hidden="true" />;
}

// Full home page skeleton — matches the actual Home layout, zero CLS
export function HomeSkeleton() {
  return (
    <div className="home-skeleton" aria-label="Loading content" aria-busy="true">
      <Skeleton className="skeleton--hero" />
      {[1, 2, 3].map((n) => (
        <div key={n} className="skeleton-row">
          <Skeleton className="skeleton--row-title" />
          <div className="skeleton-row__cards">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="skeleton--card" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// Row-only skeleton, used by MovieRow while its own fetch is pending
export function RowSkeleton() {
  return (
    <div className="skeleton-row">
      <Skeleton className="skeleton--row-title" />
      <div className="skeleton-row__cards">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Skeleton key={i} className="skeleton--card" />
        ))}
      </div>
    </div>
  );
}

// Full-screen loading state — used while auth session is being checked
export function AppLoader() {
  return (
    <div className="app-loader" aria-label="Loading Cinexa" aria-busy="true">
      <div className="app-loader__logo">
        <span className="app-loader__c">C</span>INEXA
      </div>
      <div className="app-loader__bar">
        <div className="app-loader__bar-fill" />
      </div>
    </div>
  );
}
