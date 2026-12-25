export default function Page({ title, children }) {
  return (
    <>
      <div className="bg-nuit px-4 py-14 text-center text-white"><h1 className="text-4xl font-extrabold">{title}</h1></div>
      <div className="mx-auto max-w-6xl px-4 py-14">{children}</div>
    </>
  );
}
export const seo = (title, description) => () => [
  { title: `${title} | Extra Solution Shop` }, { name: "description", content: description },
];
