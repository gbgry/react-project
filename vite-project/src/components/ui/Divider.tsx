export default function Divider() {
  return (
    <div className="relative my-5">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-gray-100" />
      </div>
      <div className="relative flex justify-center">
        <span className="px-3 bg-white text-xs text-gray-400">
          or continue with
        </span>
      </div>
    </div>
  );
}
