export default function LoadingSkeletons() {
  return (
    <div className="grid gap-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="card-surface h-32 animate-pulse" />
      ))}
    </div>
  )
}
