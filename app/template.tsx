/** Remonté à chaque changement de page : la nouvelle page apparaît en fondu (voir .page dans globals.css). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page">{children}</div>;
}
