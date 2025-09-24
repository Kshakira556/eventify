export default function Button({
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50"
    >
      {children}
    </button>
  );
}
