interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export default function Input({ label, ...props }: InputProps) {
  return (
    <label className="flex flex-col gap-1">
      {label && <span className="font-medium">{label}</span>}
      <input
        {...props}
        className="p-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
      />
    </label>
  );
}
